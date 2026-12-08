import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { holdingResponse } from '../worker/holding';
import type { Env } from '../worker/types';
import { HoldingPage } from '../src/holding';
const domain = 'https://swamimaivaastu.com';
const env = {
  ASSETS: {
    fetch: async (req: Request) =>
      new Response(
        new URL(req.url).pathname === '/coming-soon.html'
          ? renderToStaticMarkup(createElement(HoldingPage, { script: '/assets/site-build123.js' }))
          : 'brand asset',
      ),
  },
} as unknown as Env;
const visit = (p: string, method = 'GET') => holdingResponse(new Request(domain + p, { method }), env);
test('the public holding page offers an analytics choice without embedding a third-party script or booking form', async () => {
  const r = await visit('/');
  const html = await r.text();
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('cache-control'), 'no-store');
  assert.match(html, /<h1>Coming soon<\/h1>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/swamimaivaastu\.com\/"\/>/);
  assert.match(html, /<meta property="og:url" content="https:\/\/swamimaivaastu\.com\/"\/>/);
  assert.match(html, /noindex,nofollow/);
  assert.doesNotMatch(html, /workers\.dev|googletagmanager\.com|<form|\/appointment/);
  assert.match(html, /data-consent="yes"/);
  assert.match(html, /src="\/assets\/site-build123\.js"/);
  assert.equal((await visit('/assets/site-build123.js')).status, 200);
  assert.equal((await visit('/coming-soon.css')).status, 200);
  assert.equal((await visit('/colours.css')).status, 200);
  assert.equal(await (await visit('/', 'HEAD')).text(), '');
});
test('while held, service URLs lead to the holding page and intake stays closed', async () => {
  for (const path of ['/services/vastu', '/appointment?topic=tarot-reading', '/gallery', '/thank-you']) {
    const r = await visit(path);
    assert.equal(r.status, 302);
    assert.equal(r.headers.get('location'), '/');
  }
  for (const path of [
    '/index.html',
    '/services/vastu/index.html',
    '/images/beads-760.webp',
    '/assets/site.js',
  ])
    assert.equal((await visit(path)).status, 404);
  const r = await visit('/api/enquiries', 'POST');
  assert.equal(r.status, 503);
  assert.equal(((await r.json()) as { accepted: boolean }).accepted, false);
  assert.match(await (await visit('/robots.txt')).text(), /Disallow: \/\n/);
  assert.doesNotMatch(await (await visit('/sitemap.xml')).text(), /<loc>/);
});
