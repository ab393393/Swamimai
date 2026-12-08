import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pages } from '../src/pages';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
const base = 'http://127.0.0.1:8791';
const receipt = 'SV-';
test('prerendered routes, internal links, fragments, canonical metadata and security headers', async ({
  page,
  request,
}) => {
  const targets = new Map<string, Set<string>>(),
    ids = new Map<string, Set<string>>(),
    paths = new Set(pages.map((p) => p.path));
  const imagePaths = new Set<string>();
  for (const cfg of pages) {
    const r = await page.goto(cfg.path);
    expect(r?.status(), cfg.path).toBe(cfg.path === '/404' ? 404 : 200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(cfg.title + ' | Swamimai Vaastu');
    expect((await page.title()).length, cfg.path).toBeLessThan(60);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      'https://swamimaivaastu.com' + cfg.path,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', cfg.desc);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
    expect(r?.headers()['x-robots-tag'], cfg.path).toContain('noindex');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      'https://swamimaivaastu.com' + cfg.path,
    );
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /\S/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https:\/\/swamimaivaastu\.com\/images\//,
    );
    await expect(page.locator('meta[property="og:image:type"]')).toHaveAttribute(
      'content',
      /^image\/(webp|jpeg)$/,
    );
    const document = await page.evaluate(() => ({
      anchors: [...window.document.querySelectorAll<HTMLAnchorElement>('a[href]')].map((x) => x.href),
      ids: [...window.document.querySelectorAll('[id]')].map((e) => e.id),
      crumbs: [...window.document.querySelectorAll('nav[aria-label="Breadcrumb"] li')].map(
        (item) => item.textContent,
      ),
      copy: window.document.body.textContent,
      headings: [...window.document.querySelectorAll('main :is(h1, h2, h3, h4, h5, h6)')].map(
        (heading) => ({ level: Number(heading.tagName[1]), text: heading.textContent?.trim() }),
      ),
      images: [...window.document.images].map((image) => ({
        alt: image.getAttribute('alt'),
        width: image.width,
        height: image.height,
        thumbnail: image.closest('.thumbs button')?.getAttribute('aria-label'),
        paths: [
          image.getAttribute('src') ?? '',
          ...image.srcset
            .split(',')
            .filter(Boolean)
            .map((source) => source.trim().split(/\s+/)[0]),
        ],
      })),
      forms: [...window.document.forms].map((form) => ({
        action: form.getAttribute('action'),
        method: form.getAttribute('method'),
        unlabelled: [...form.querySelectorAll('input:not([type="hidden"]), select, textarea')]
          .filter(
            (control) => !control.id || !form.querySelector(`label[for="${CSS.escape(control.id)}"]`),
          )
          .map((control) => control.getAttribute('name')),
      })),
      graph: JSON.parse(
        window.document.querySelector('script[type="application/ld+json"]')!.textContent || '{}',
      ),
    }));
    const nodes: Record<string, unknown>[] = document.graph['@graph'];
    const node = (type: string) => nodes.find((entry) => entry['@type'] === type);
    expect(
      nodes.some((entry) => JSON.stringify(entry['@type']) === '["Organization","LocalBusiness"]'),
    ).toBeTruthy();
    expect(document.copy, cfg.path).not.toMatch(/\bvastu\b|Preview form\./i);
    expect(document.headings[0]?.level, cfg.path).toBe(1);
    for (const [index, heading] of document.headings.entries()) {
      expect(heading.text, cfg.path).toBeTruthy();
      if (index)
        expect(heading.level, cfg.path).toBeLessThanOrEqual(document.headings[index - 1].level + 1);
    }
    for (const image of document.images) {
      expect(image.width && image.height, cfg.path).toBeTruthy();
      if (image.thumbnail) {
        expect(image.thumbnail).toMatch(/^View /);
        expect(image.alt).toBe('');
      } else {
        expect(image.alt).toMatch(/\S/);
        expect(image.alt).not.toMatch(/^Editorial illustration/i);
      }
      for (const path of image.paths) {
        expect(path).toMatch(/^\/images\//);
        imagePaths.add(path);
      }
    }
    const shareImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    imagePaths.add(new URL(shareImage!).pathname);
    expect(document.forms).toHaveLength(['/', '/appointment'].includes(cfg.path) ? 1 : 0);
    for (const form of document.forms) {
      expect(form.action).toBe('/api/enquiries');
      expect(form.method).toBe('post');
      expect(form.unlabelled).toEqual([]);
    }
    if (cfg.path !== '/') {
      const crumbs = node('BreadcrumbList')?.itemListElement as { name: string; position: number }[];
      expect(crumbs.map(({ name }) => name)).toEqual(document.crumbs);
      expect(crumbs.map(({ position }) => position)).toEqual(crumbs.map((_, i) => i + 1));
    }
    if (cfg.path.startsWith('/services/')) {
      const service = node('Service');
      expect(service).toBeDefined();
      expect(node('WebPage')?.mainEntity).toEqual({ '@id': service?.['@id'] });
      await expect(page.locator('#examples h2')).toBeVisible();
      expect(await page.locator('#examples dt').count(), cfg.path).toBeGreaterThanOrEqual(2);
      const faqEntries = await page.locator('#questions details').evaluateAll((entries) =>
        entries.map((entry) => ({
          '@type': 'Question',
          name: entry.querySelector('summary')?.textContent,
          acceptedAnswer: { '@type': 'Answer', text: entry.querySelector('p')?.textContent },
        })),
      );
      expect(node('FAQPage')?.mainEntity, cfg.path).toEqual(faqEntries);
    }
    if (cfg.path.startsWith('/products/')) {
      expect(node('CollectionPage')).toBeDefined();
      expect(node('Product')).toBeUndefined();
    }
    expect(document.ids.length).toBe(new Set(document.ids).size);
    ids.set(cfg.path, new Set(document.ids));
    for (const a of document.anchors) {
      const u = new URL(a);
      if (u.origin !== base) continue;
      expect(paths.has(u.pathname), cfg.path + ' links to ' + u.pathname).toBeTruthy();
      if (u.hash) {
        const set = targets.get(u.pathname) || new Set();
        set.add(u.hash.slice(1));
        targets.set(u.pathname, set);
      }
    }
    for (const header of [
      'content-security-policy',
      'strict-transport-security',
      'x-content-type-options',
      'x-frame-options',
      'permissions-policy',
      'referrer-policy',
    ])
      expect(r?.headers()[header], header).toBeTruthy();
  }
  for (const path of imagePaths) {
    const image = await request.head(path);
    expect(image.status(), path).toBe(200);
    expect(image.headers()['content-type'], path).toMatch(/^image\/(webp|jpeg|png)$/);
  }
  for (const [p, hashes] of targets)
    for (const h of hashes) expect(ids.get(p)?.has(h), p + '#' + h).toBeTruthy();
  for (const [source, target] of [
    ['/services//full-numerology/index.html/?utm_source=test', '/services/numerology?utm_source=test'],
    ['/terms-of-service/', '/terms'],
    ['/cancellation-and-refund-policy', '/cancellation-refunds'],
    ['/index.html', '/'],
  ]) {
    const redirect = await request.get(source, { maxRedirects: 0 });
    expect(redirect.status()).toBe(301);
    expect(redirect.headers().location).toBe(base + target);
    expect(redirect.headers()['x-robots-tag']).toContain('noindex');
    expect((await request.get(target, { maxRedirects: 0 })).status()).toBe(200);
  }
  for (const path of ['/unlisted-page', '/.env', '/coming-soon.html'])
    expect((await request.get(path)).status()).toBe(404);
  const previewRobots = await request.get('/robots.txt');
  expect(await previewRobots.text()).toBe('User-agent: *\nDisallow: /\n');
  const previewSitemap = await request.get('/sitemap.xml');
  expect(previewSitemap.headers()['x-robots-tag']).toContain('noindex');
  expect(await previewSitemap.text()).not.toContain('<loc>');
  expect(await (await request.head('/sitemap.xml')).body()).toHaveLength(0);

  const robots = await readFile('dist/robots.txt', 'utf8');
  expect(robots).toContain('Sitemap: https://swamimaivaastu.com/sitemap.xml');
  const liveSitemap = await readFile('dist/sitemap.xml', 'utf8');
  const urls = [...liveSitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
  expect(urls).toEqual(
    pages.filter((cfg) => !cfg.noindex).map((cfg) => 'https://swamimaivaastu.com' + cfg.path),
  );
  const llms = await request.get('/llms.txt');
  const resource = await llms.text();
  expect(llms.headers()['x-robots-tag']).toContain('noindex');
  expect(resource).toContain('## Consultations');
  expect(resource).toContain('https://swamimaivaastu.com/services/vastu');
  expect(resource).not.toContain('https://swamimaivaastu.com/appointment');
});
test('mobile, tablet and desktop fit, keyboard navigation, finder and gallery', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (x) => errors.push(x.message));
  for (const width of [320, 375, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ['/', '/appointment', '/services/mobile-numerology', '/gallery', '/contact']) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        path + ' at ' + width,
      ).toBeTruthy();
    }
  }
  await page.goto('/');
  const desktopServices = page.locator('.wide-nav .services-dropdown');
  await expect(page.locator('.wide-nav .services-dropdown + a')).toHaveText('Crystals & Rudraksha');
  await desktopServices.locator('summary').click();
  await expect(desktopServices.getByRole('link')).toHaveCount(14);
  await page.keyboard.press('Escape');
  await expect(desktopServices.getByRole('link')).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.locator('.mobile-menu > summary');
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.mobile-menu nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await page.keyboard.press('Enter');
  const dropdown = page.locator('.mobile-menu .services-dropdown');
  const trigger = dropdown.locator('summary');
  await expect(dropdown.getByRole('link')).toHaveCount(0);
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(dropdown.getByRole('link')).toHaveCount(14);
  await expect(dropdown.getByRole('link', { name: 'All services' })).toHaveAttribute(
    'href',
    '/services',
  );
  await dropdown.getByRole('link', { name: 'Vaastu consultation', exact: true }).click();
  await expect(page).toHaveURL(/\/services\/vastu$/);
  await page.goto('/services');
  await page.getByLabel('Find a consultation').fill('xyz');
  await expect(page.locator('[data-result]')).toContainText('No matching');
  await page.getByLabel('Find a consultation').fill('phone number');
  await expect(page.locator('.offer-row:visible')).toHaveCount(1);
  await expect(page.locator('.offer-row:visible')).toContainText('Mobile numerology');
  await page.getByLabel('Find a consultation').fill('Tarot');
  await expect(page.locator('.offer-row:visible')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/gallery');
  await page.locator('[data-next]').click();
  await expect(page.locator('[data-count]')).toHaveText('2 of 5');
  await page.locator('.gallery-track').focus();
  await page.keyboard.press('End');
  await expect(page.locator('[data-count]')).toHaveText('5 of 5');
  expect(errors).toEqual([]);
});
test('automated accessibility across main page templates', async ({ page }) => {
  for (const p of [
    '/',
    '/services',
    '/services/numerology',
    '/products',
    '/gallery',
    '/blog',
    '/appointment',
    '/privacy',
    '/contact',
    '/404',
  ]) {
    await page.goto(p);
    const violations = (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
    expect(violations, p).toEqual([]);
  }
});
test('AJAX and native forms save, retain validation errors, and show authenticated receipts', async ({
  page,
  browser,
}) => {
  await page.goto('/');
  const choices = page.getByRole('region', { name: 'Choose a consultation' });
  await choices.getByRole('link', { name: 'Tarot reading', exact: true }).click();
  await page.locator('.detail-hero').getByRole('link', { name: 'Request this consultation' }).click();
  await expect(page).toHaveURL(/\/appointment\?topic=tarot-reading$/);
  await expect(page.locator('#topic')).toHaveValue('tarot-reading');
  await page.locator('#name').fill('Synthetic QA');
  const method = page.getByLabel('Reply by');
  const contact = page.locator('#contact');
  const status = page.locator('.form-status');
  await expect(method).toHaveAttribute('required');
  await expect(contact).toHaveAttribute('type', 'email');
  await method.selectOption('whatsapp');
  await expect(contact).toHaveAccessibleName('WhatsApp number *');
  await expect(contact).toHaveAttribute('type', 'tel');
  await expect(contact).toHaveAttribute('inputmode', 'tel');
  await contact.fill('1234');
  await page.locator('[type=submit]').click();
  await expect(contact).toHaveAttribute('aria-invalid', 'true');
  await expect(status).toContainText('Enter a valid mobile number');
  await method.selectOption('email');
  await expect(contact).not.toHaveAttribute('aria-invalid');
  await expect(status).toBeEmpty();
  await contact.fill('smoke@example.invalid');
  await page.locator('#message').fill('[TEST] local interface QA');
  await page.locator('[type=submit]').click();
  await expect(page).toHaveURL(/thank-you/);
  await expect(page.locator('#receipt-ref')).toContainText(receipt);
  expect(
    await page
      .locator('#receipt-ref')
      .evaluate((element) => getComputedStyle(element, '::before').animationName),
  ).toBe('none');
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL: base });
  const native = await ctx.newPage();
  await native.goto('/appointment?topic=crystals');
  await expect(native.locator('#topic')).toHaveValue('crystals');
  await native.locator('#name').fill('Synthetic native QA');
  await native.locator('#contact').fill('invalid');
  await native.locator('#time').selectOption('1 PM–4 PM');
  await native.locator('[type=submit]').click();
  await expect(native.locator('.form-status')).toContainText('valid email');
  await expect(native.locator('#contact')).toHaveAttribute('aria-invalid', 'true');
  await expect(native.locator('#contact')).toHaveAccessibleDescription(/Enter a valid email address\./);
  await expect(native.locator('#name')).toHaveValue('Synthetic native QA');
  await expect(native.locator('#time')).toHaveValue('1 PM–4 PM');
  await native.locator('#method').selectOption('phone');
  await native.locator('#contact').fill('+44 7700 900123');
  await native.locator('#message').fill('[TEST] native form QA');
  await native.locator('[type=submit]').click();
  await expect(native.locator('#receipt-ref')).toContainText(receipt);
  await ctx.close();
});
test('API enforces origin, type, method, idempotency and size limits', async ({ request }) => {
  const data = {
    name: 'Synthetic QA',
    method: 'email',
    contact: 'smoke@example.invalid',
    topic: 'vastu',
    requestId: randomUUID(),
    message: '[TEST] local API verification',
  };
  const headers = { Origin: base, Accept: 'application/json' };
  expect((await request.get('/api/enquiries')).status()).toBe(405);
  expect(
    (
      await request.post('/api/enquiries', {
        data,
        headers: { ...headers, Origin: 'https://example.invalid' },
      })
    ).status(),
  ).toBe(403);
  expect((await request.post('/api/enquiries', { data: 'a'.repeat(12300), headers })).status()).toBe(
    413,
  );
  expect(
    (
      await request.post('/api/enquiries', {
        data: 'text',
        headers: { ...headers, 'Content-Type': 'text/plain' },
      })
    ).status(),
  ).toBe(415);
  const first = await request.post('/api/enquiries', { data, headers });
  expect(first.status(), await first.text()).toBe(201);
  const again = await request.post('/api/enquiries', { data, headers });
  expect(again.status()).toBe(200);
  expect((await again.json()).duplicate).toBe(true);
  expect(
    (await request.post('/api/enquiries', { data: { ...data, topic: 'reiki' }, headers })).status(),
  ).toBe(409);
});

test('homepage property enquiries validate, preserve context and return a receipt', async ({ page }) => {
  await page.goto('/');
  const inquiry = page.locator('#property-enquiry');
  const phone = inquiry.getByLabel('Phone or WhatsApp number');
  await expect(inquiry.getByText('Preview form.', { exact: false })).toHaveCount(0);
  await expect(inquiry).toHaveAttribute('action', '/api/enquiries');
  for (const id of ['property-name', 'property-contact', 'property-type', 'property-locality']) {
    await expect(inquiry.locator(`label[for="${id}"]`)).toHaveCount(1);
    await expect(inquiry.locator(`#${id}`)).toHaveAttribute('required');
  }
  await expect(phone).toHaveAttribute('type', 'tel');
  await expect(phone).toHaveAttribute('inputmode', 'tel');
  await inquiry.getByLabel('Your name').fill('Sample Home');
  await phone.fill('1234');
  await inquiry.getByLabel('Property type').selectOption('Home or flat');
  await inquiry.getByLabel('City or locality').fill('Thane West');
  await inquiry.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(inquiry.getByRole('status')).toContainText('Enter a valid mobile number');
  await expect(phone).toHaveAttribute('aria-invalid', 'true');
  await expect(phone).toHaveAccessibleDescription(/Enter a valid mobile number/);
  await expect(inquiry.getByLabel('City or locality')).toHaveValue('Thane West');
  await phone.fill('+44 7700 900123');
  expect(await phone.evaluate((element: HTMLInputElement) => element.validity.valid)).toBe(true);
  await phone.fill('+91 9999900000');
  await expect(phone).not.toHaveAttribute('aria-invalid');
  await inquiry.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page).toHaveURL(/\/thank-you$/);
  await expect(page.locator('#receipt-ref')).toContainText('SV-');
  await expect(page.locator('#receipt-copy')).toContainText('Your preview enquiry was saved');
});

test('stored requests remain retrievable on retry when the local rate limit is reached', async ({
  request,
}) => {
  const headers = { Origin: base, Accept: 'application/json' };
  const make = () => ({
    name: 'Local limit test',
    method: 'email',
    contact: 'limit@example.invalid',
    topic: 'numerology',
    requestId: randomUUID(),
    message: '[TEST] Local rate cap',
  });
  const first = make();
  expect((await request.post('/api/enquiries', { headers, data: first })).status()).toBe(201);
  let status = 201;
  for (let i = 0; i < 7 && status === 201; i++)
    status = (await request.post('/api/enquiries', { headers, data: make() })).status();
  expect(status).toBe(429);
  const retry = await request.post('/api/enquiries', { headers, data: first });
  expect(retry.status()).toBe(200);
  expect((await retry.json()).duplicate).toBe(true);
});

test('answer-first copy and visible FAQ details match structured data', async ({ page, request }) => {
  for (const cfg of pages.filter((p) => /^\/(services|products)\//.test(p.path))) {
    const response = await request.get(cfg.path);
    expect(response.headers()['x-robots-tag']).toContain('noindex');
    expect(await response.text()).toContain('id="quick-answer"');
  }
  await page.goto('/services/vastu');
  await expect(
    page.getByRole('heading', { name: 'What should I bring to a Vaastu consultation for a flat?' }),
  ).toBeVisible();
  const question = 'Can I ask about a floor plan before buying a flat in Thane?';
  await page.getByText(question, { exact: true }).click();
  const answer = page.locator('#questions details[open] p');
  await expect(answer).toContainText('comparing or considering a property');
  const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(
    graph['@graph'].find((x: { '@type': string }) => x['@type'] === 'FAQPage').mainEntity,
  ).toContainEqual({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: await answer.textContent() },
  });
});

test('Cosmic Aura supports motion preferences and the calendar displays a static festival message', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const aura = page.locator('.cosmic-aura');
  await expect(aura).toHaveAttribute('aria-hidden', 'true');
  await expect(aura).toHaveAttribute('data-drawing', '');
  expect((await aura.locator('i').allTextContents()).sort()).toEqual(
    ['E', 'W', 'N', 'S', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].sort(),
  );
  await page.getByRole('button', { name: 'Pause background motion' }).click();
  await expect(aura).not.toHaveAttribute('data-drawing', '');
  await page.getByRole('button', { name: 'Resume background motion' }).click();
  await expect(aura).toHaveAttribute('data-drawing', '');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(aura).not.toHaveAttribute('data-drawing', '');
  await expect(aura.locator('i').first()).toBeVisible();
  await expect(page).toHaveTitle('Numerology & Vaastu in Thane West | Swamimai Vaastu');
  await expect(page.locator('h1')).toHaveText('Vaastu for homes and workplaces.');
  for (const name of [
    'Choose a consultation',
    'Vaastu consultations',
    'Numerology consultations in Thane West',
    'How we review your space',
    'Advice grounded in how you live and work',
    'Crystals & Rudraksha',
    'Consultation guides',
    'Before you enquire',
    'Tell us about your property',
  ])
    await expect(page.getByRole('heading', { name, level: 2, exact: true })).toBeVisible();
  await expect(
    page.locator('.scope-grid').getByRole('link', { name: 'Residential Vaastu' }),
  ).toHaveAttribute('href', '/services/vastu#residential');
  await expect(
    page.locator('.practice-hero').getByRole('link', { name: 'Chat on WhatsApp' }),
  ).toHaveAttribute('href', 'https://wa.me/919769590257');
  await expect(
    page.locator('.practice-hero').getByRole('link', { name: 'numerology readings' }),
  ).toHaveAttribute('href', '#numerology');
  const numerology = page.getByRole('region', { name: 'Numerology consultations in Thane West' });
  for (const [name, href] of [
    ['Full numerology reading', '/services/numerology'],
    ['Name numerology', '/services/name-numerology'],
    ['Mobile number numerology', '/services/mobile-numerology'],
    ['Vedic numerology', '/services/vedic-numerology'],
  ]) {
    await expect(numerology.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  const choices = page.getByRole('region', { name: 'Choose a consultation' });
  for (const [name, href] of [
    ['Numerology', '/services/numerology'],
    ['Vaastu', '/services/vastu'],
    ['Tarot reading', '/services/tarot-reading'],
    ['Reiki', '/services/reiki'],
    ['All services', '/services'],
  ]) {
    await expect(choices.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  await expect(
    page.locator('.practice-hero').getByRole('link', { name: 'Request a consultation' }),
  ).toHaveAttribute('href', '/appointment');
  await page.clock.setFixedTime(new Date('2026-12-02T12:00:00Z'));
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/appointment');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  await page.getByText('Browse the calendar', { exact: true }).click();
  await expect(page.locator('[data-calendar-month]')).toHaveText('December 2026');
  const dateTargets = await page.locator('.calendar-grid button').evaluateAll((buttons) =>
    buttons.every((button) => {
      const bounds = button.getBoundingClientRect();
      return bounds.width >= 44 && bounds.height >= 44 && bounds.left >= 0 && bounds.right <= innerWidth;
    }),
  );
  expect(dateTargets).toBe(true);
  await expect(page.getByRole('button', { name: 'Previous month' })).toBeDisabled();
  await page.getByRole('button', { name: 'Next month' }).click();
  await expect(page.locator('[data-calendar-month]')).toHaveText('January 2027');
  await page.getByRole('button', { name: 'Previous month' }).click();
  await page.getByRole('button', { name: /25 December 2026/ }).click();
  await expect(page.locator('#date')).toHaveValue('2026-12-25');
  await expect(page.locator('#date')).toBeFocused();
  await expect(page.locator('[data-festival-message]')).toHaveText('Christmas on your selected date.');
  await expect(page.locator('.festival-effects')).toHaveCount(0);
  await page.locator('#date').fill('2026-12-24');
  await expect(page.locator('[data-festival-message]')).toBeEmpty();
});

test('mobile navigation fits at 320px with enlarged text and dismisses when focus leaves', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  const menu = page.locator('.mobile-menu');
  const navButton = menu.locator(':scope > summary');
  await navButton.focus();
  await page.keyboard.press('Enter');
  const services = menu.locator('.services-dropdown > summary');
  await services.focus();
  await page.keyboard.press('Enter');
  await expect(menu.getByRole('link', { name: 'All services' })).toBeVisible();
  for (const locator of [
    page.locator('.nav-cta'),
    navButton,
    menu.locator('nav'),
    page.locator('.practice-hero h1'),
    page.locator('.practice-hero .hero-cta'),
  ]) {
    const bounds = await locator.boundingBox();
    expect(bounds?.x).toBeGreaterThanOrEqual(0);
    expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(320);
  }
  await menu.getByRole('link', { name: 'Contact', exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(menu).not.toHaveAttribute('open', '');
});

test('mobile menu reverses from its visible state and reduced motion clears an exit', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const menu = page.locator('.mobile-menu');
  const trigger = menu.locator(':scope > summary');
  const panel = menu.locator('nav');
  if (
    await page.evaluate(() =>
      CSS.supports('(transition-behavior: allow-discrete) and selector(details::details-content)'),
    )
  ) {
    const reversal = await menu.evaluate((element) => {
      const nav = element.querySelector('nav')!;
      const trigger = element.querySelector('summary')!;
      const click = () => {
        trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
        const animation = nav.getAnimations()[0]!;
        const effect = animation.effect as KeyframeEffect;
        animation.pause();
        animation.currentTime = 35;
        const { transform, opacity } = getComputedStyle(nav);
        const [first] = effect.getKeyframes();
        return {
          open: element.hasAttribute('open'),
          inert: nav.inert,
          visible: getComputedStyle(element, '::details-content').contentVisibility === 'visible',
          duration: effect.getTiming().duration,
          first: [first.transform, first.opacity],
          current: [transform, opacity],
        };
      };
      const opening = click();
      const closing = click();
      const reopening = click();
      click();
      return { opening, closing, reopening };
    });
    expect(reversal.opening).toMatchObject({ open: true, inert: false, duration: 160 });
    expect(reversal.closing).toMatchObject({
      open: false,
      inert: true,
      visible: true,
      duration: 120,
      first: reversal.opening.current,
    });
    expect(reversal.reopening).toMatchObject({
      open: true,
      inert: false,
      duration: 160,
      first: reversal.closing.current,
    });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(menu).not.toHaveAttribute('data-exiting', '');
    await expect(panel).toBeHidden();
  } else {
    await trigger.click();
    await expect(panel).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
  }
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  expect(await panel.evaluate((element) => element.getAnimations().length)).toBe(0);
});

test('pending enquiry label keeps the submit button in place', async ({ page }) => {
  await page.goto('/appointment?topic=vastu');
  await page.locator('#name').fill('Synthetic motion QA');
  await page.locator('#contact').fill('motion@example.invalid');
  let respond!: () => void;
  const pending = new Promise<void>((resolve) => {
    respond = resolve;
  });
  await page.route('**/api/enquiries', async (route) => {
    await pending;
    await route.fulfill({ status: 400, json: { error: 'Retry using the enquiry form.' } });
  });
  const button = page.locator('.enquiry-submit');
  const dimensions = () =>
    button.evaluate((element) => {
      const control = element as HTMLElement;
      return [control.offsetWidth, control.offsetHeight, control.offsetTop];
    });
  const rest = await dimensions();
  try {
    await button.click();
    await expect(page.getByRole('button', { name: 'Sending…' })).toBeDisabled();
    expect(await dimensions()).toEqual(rest);
  } finally {
    respond();
  }
  await expect(page.locator('.form-status')).toContainText('Retry using the enquiry form.');
  await expect(page.getByRole('button', { name: 'Send enquiry' })).toBeEnabled();
});

test('services and WhatsApp use pointer feedback while keyboard and reduced motion stay instant', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const disclosure = page.locator('.wide-nav .services-dropdown');
  const summary = disclosure.locator('summary');
  const chevron = disclosure.locator('.services-chevron');
  const duration = () =>
    chevron.evaluate((element) => getComputedStyle(element, '::before').transitionDuration);
  await summary.click();
  await expect(disclosure.getByRole('link', { name: 'All services' })).toBeVisible();
  expect(await duration()).toBe('0.15s');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(disclosure).not.toHaveAttribute('open', '');
  expect(await duration()).toBe('0s');
  const whatsapp = page.locator('.practice-hero [data-track="whatsapp"]');
  const arrow = whatsapp.locator('svg');
  await whatsapp.hover();
  await expect(whatsapp).toHaveCSS('text-decoration-line', 'underline');
  await page.mouse.down();
  await expect(arrow).toHaveCSS('transform', 'matrix(0.96, 0, 0, 0.96, 0, 0)');
  await expect(arrow).toHaveCSS('transition-duration', '0s');
  await expect(whatsapp).toHaveCSS('transform', 'none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(arrow).toHaveCSS('transform', 'none');
  await page.mouse.move(0, 200);
  await page.mouse.up();
  await summary.click();
  await expect(disclosure).toHaveAttribute('open', '');
  expect(await duration()).toBe('0s');
});

test('editorial motion follows the scroll and cleans up when reduced motion changes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const root = page.locator('html');
  await expect(root).toHaveClass(/\blenis\b/);
  const mast = page.locator('.mast');
  const headerTop = await mast.evaluate((element) => element.getBoundingClientRect().top);
  const choices = page.locator('.consultation-choices h2');
  await expect(choices).toHaveAttribute('data-reveal-pending', '');
  await page.mouse.move(20, 450);
  await page.mouse.wheel(0, 620);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(600);
  await expect(mast).toHaveAttribute('data-scrolled', '');
  expect(await mast.evaluate((element) => element.getBoundingClientRect().top)).toBe(headerTop);
  await expect(root).not.toHaveClass(/\blenis-smooth\b/);
  await choices.scrollIntoViewIfNeeded();
  await expect(choices).not.toHaveAttribute('data-reveal-pending', '');
  await expect(choices).toHaveCSS('opacity', '1');

  const rail = page.locator('.process-rail-progress');
  await expect(rail).toHaveAttribute('d', /C/);
  const progress = () =>
    rail.evaluate((element) => 1 - parseFloat(getComputedStyle(element).strokeDashoffset));
  const scrollToTimeline = (ratio: number) =>
    page.locator('.process-rail').evaluate((element, ratio) => {
      const rect = element.getBoundingClientRect();
      scrollTo(0, scrollY + rect.top + rect.height * ratio - innerHeight * 0.54);
    }, ratio);
  await scrollToTimeline(0.5);
  await expect.poll(progress).toBeCloseTo(0.5, 1);
  await scrollToTimeline(1.1);
  await expect.poll(progress).toBeCloseTo(1, 2);
  await scrollToTimeline(0.25);
  await expect.poll(progress).toBeCloseTo(0.25, 1);

  await page.locator('.brand-ticker').scrollIntoViewIfNeeded();
  const ticker = page.locator('.ticker-track');
  const pause = page.getByRole('button', { name: 'Pause banner motion' });
  await expect(ticker).toHaveCSS('animation-play-state', 'running');
  await pause.focus();
  await page.keyboard.press('Space');
  await expect(pause).toHaveAttribute('aria-pressed', 'true');
  await expect(ticker).toHaveCSS('animation-play-state', 'paused');
  await scrollToTimeline(0.5);
  await expect.poll(progress).toBeCloseTo(0.5, 1);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(root).not.toHaveClass(/\blenis\b/);
  await expect.poll(progress).toBe(1);
  await expect(rail).toHaveAttribute('d', /C/);
  await expect(pause).toBeHidden();
  await expect(page.locator('[data-reveal-pending]')).toHaveCount(0);
  await expect(ticker).toHaveCSS('animation-name', 'none');
  await page.evaluate(() => scrollTo(0, 0));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(root).toHaveClass(/\blenis\b/);
  await expect(choices).not.toHaveAttribute('data-reveal-pending', '');
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(rail).toHaveAttribute('d', /^M[\d.]+ 0 V[\d.]+$/);
  await scrollToTimeline(0.5);
  await expect.poll(progress).toBeCloseTo(0.5, 1);
});

test('editorial hovers, sticky media and the FAQ preserve native interaction', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const card = page.locator('.journal-card').first();
  await card.hover();
  await expect(card.locator('img')).toHaveCSS('transform', 'matrix(1.05, 0, 0, 1.05, 0, 0)');
  await expect(card.locator('.link-arrow')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 4, 0)');
  await expect(page.locator('.practice-introduction figure')).toHaveCSS('position', 'sticky');

  const faq = page.locator('.home-faq details').first();
  const summary = faq.locator('summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(faq).toHaveAttribute('open', '');
  await expect(faq.locator('p')).toBeVisible();
  if (await page.evaluate(() => CSS.supports('selector(details::details-content)'))) {
    expect(
      await faq.evaluate((element) => getComputedStyle(element, '::details-content').transitionProperty),
    ).toContain('grid-template-rows');
  }
  await page.keyboard.press('Enter');
  await expect(faq).not.toHaveAttribute('open', '');
  await expect(summary).toBeFocused();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.practice-introduction figure')).toHaveCSS('position', 'static');
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.practice-introduction figure')).toHaveCSS('position', 'static');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test('the consultation gallery pins on a short desktop and remains browsable without pinning', async ({
  page,
}) => {
  await page.setViewportSize({ width: 828, height: 548 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#choose-a-consultation');

  const section = page.locator('#choose-a-consultation');
  const panel = section.locator('.consultation-index');
  const gallery = section.locator('.consultation-gallery');
  await expect(section).toHaveAttribute('data-scroll-gallery', '');
  const { start, distance } = await panel.evaluate((element) => {
    const viewport = element.querySelector('.consultation-gallery')!;
    const header = document.querySelector('.mast-inner')!;
    const inset = Math.round(header.getBoundingClientRect().bottom + 16);
    return {
      start: scrollY + element.getBoundingClientRect().top - inset,
      distance: viewport.scrollWidth - viewport.clientWidth,
    };
  });
  expect(distance).toBeGreaterThan(200);
  const move = (ratio: number) =>
    page.evaluate((offset) => scrollTo(0, offset), start + distance * ratio);
  const offset = () => gallery.evaluate((element, width) => element.scrollLeft / width, distance);

  await move(0.15);
  await expect(panel).toHaveCSS('position', 'fixed');
  await expect.poll(offset).toBeCloseTo(0.15, 1);
  const top = await panel.evaluate((element) => element.getBoundingClientRect().top);
  await page.mouse.move(400, 250);
  let previousOffset = await offset();
  const byWheel = Math.round(distance * 0.12);
  for (const amount of [byWheel, byWheel, -byWheel]) {
    const target = previousOffset + amount / distance;
    await page.mouse.wheel(0, amount);
    await expect.poll(offset).toBeCloseTo(target, 1);
    await expect(page.locator('html')).not.toHaveClass(/\blenis-smooth\b/);
    const current = await offset();
    expect(Math.sign(current - previousOffset)).toBe(Math.sign(amount));
    expect(await panel.evaluate((element) => element.getBoundingClientRect().top)).toBeCloseTo(top, 0);
    previousOffset = current;
  }
  const reiki = section.getByRole('link', { name: 'Reiki', exact: true });
  const allServices = section.getByRole('link', { name: 'All services', exact: true });
  await allServices.focus();
  await expect(allServices).toBeFocused();
  for (const name of [
    'Previous consultation',
    'Next consultation',
    'Numerology',
    'Vaastu',
    'Tarot reading',
    'Reiki',
  ]) {
    await page.keyboard.press('Tab');
    await expect(
      section.getByRole(/consultation$/.test(name) ? 'button' : 'link', { name, exact: true }),
    ).toBeFocused();
  }
  await expect(reiki).toBeFocused();
  await expect
    .poll(() =>
      reiki.evaluate((link) => {
        const card = link.closest('.consultation-choice')!.getBoundingClientRect();
        const visible = link.closest('.consultation-gallery')!.getBoundingClientRect();
        return card.left >= visible.left - 1 && card.right <= visible.right + 1;
      }),
    )
    .toBe(true);

  await move(0.2);
  await expect.poll(offset).toBeCloseTo(0.2, 1);
  await move(1.15);
  await expect(panel).not.toHaveCSS('position', 'fixed');
  await expect.poll(offset).toBeCloseTo(1, 2);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(section).not.toHaveAttribute('data-scroll-gallery', '');
  await expect(panel).not.toHaveCSS('position', 'fixed');
  await expect(gallery).toHaveCSS('overflow-x', 'auto');
  const previous = section.getByRole('button', { name: 'Previous consultation' });
  await previous.focus();
  await gallery.evaluate((element) => (element.scrollLeft = 0));
  await expect(previous).toBeDisabled();
  await section.getByRole('button', { name: 'Next consultation' }).click();
  await expect.poll(offset).toBeGreaterThan(0.3);
  await previous.click();
  await expect.poll(offset).toBe(0);

  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(gallery).toHaveCSS('overflow-x', 'auto');
  await expect(section).not.toHaveAttribute('data-scroll-gallery', '');
  expect(await gallery.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeGreaterThan(
    200,
  );
});

test('the homepage keyword underline draws once and stays visible with reduced motion', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const animation = (word: ReturnType<typeof page.locator>) =>
    word.evaluate((element) => getComputedStyle(element, '::after').animationName);

  for (const [id, text] of [
    ['vastu-title', 'Vaastu'],
    ['numerology-title', 'Numerology'],
  ]) {
    const heading = page.locator('#' + id);
    const word = heading.locator('.keyword-underline');
    await expect(word).toHaveText(text);
    await expect(heading).toHaveAttribute('data-reveal-pending', '');
    await heading.scrollIntoViewIfNeeded();
    await expect.poll(() => animation(word)).toBe('draw-keyword-underline');
    await expect.poll(() => animation(word)).toBe('none');
  }

  const first = page.locator('#vastu-title .keyword-underline');
  await page.locator('#vastu-title').scrollIntoViewIfNeeded();
  expect(await animation(first)).toBe('none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.locator('#vastu-title').scrollIntoViewIfNeeded();
  expect(await animation(first)).toBe('none');
  const stroke = await first.evaluate((element) => getComputedStyle(element, '::after').clipPath);
  expect(stroke).toMatch(/^polygon/);
});
