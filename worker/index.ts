import { profile, dateInIndia } from '../src/profile';
import { offerings } from '../src/offerings';
import { EnquiryFieldError, reference, validId, validate, type Enquiry } from '../src/enquiry';
import type { Env } from './types';
import { closedCrawlResponse, holdingResponse } from './holding';
export { EnquiryRegister } from './register';
const aliases: Record<string, string> = {
  '/site.xml': '/sitemap.xml',
  '/home': '/',
  '/consultations': '/services',
  '/services/full-numerology': '/services/numerology',
  '/journal': '/blog',
  '/book': '/appointment',
  '/contact-us': '/contact',
  '/privacy-policy': '/privacy',
  '/refund-policy': '/cancellation-refunds',
  '/terms-of-service': '/terms',
  '/cancellation-and-refund-policy': '/cancellation-refunds',
  '/cancellation-refund-policy': '/cancellation-refunds',
  '/crystals': '/products/crystals',
  '/rudraksha': '/products/rudraksha',
};
const errors: Record<number, string> = {
  400: 'Check the form and try again.',
  403: 'Open the enquiry form on this site and try again.',
  405: 'Use the enquiry form to send a request.',
  409: 'This request already has a receipt. Reload the form to send a different enquiry.',
  413: 'This request is too large. Shorten your message.',
  415: 'Use the website enquiry form.',
  429: 'Too many enquiries were received. Please try again in ten minutes.',
  503: 'We could not confirm your enquiry. Your details are still here. Please retry.',
};
const origin = new URL(profile.origin);
const loopback = (host: string) => ['localhost', '127.0.0.1', '[::1]'].includes(host);
function receiptName(url: URL) {
  return url.protocol === 'http:' && loopback(url.hostname) ? 'sv-local-receipt' : '__Host-sv-receipt';
}
function permitsEnquiryForm(env: Env, host: string) {
  const accountSuffix = profile.workerHost.slice(profile.workerHost.indexOf('.'));
  return (
    host === origin.hostname ||
    host === profile.workerHost ||
    loopback(host) ||
    (env.SITE_ENV === 'staging' && host.endsWith(accountSuffix))
  );
}
function common(r: Response, indexable: boolean, https = true) {
  const resp = new Response(r.body, r);
  resp.headers.set('X-Content-Type-Options', 'nosniff');
  resp.headers.set('X-Frame-Options', 'DENY');
  resp.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  resp.headers.set('Strict-Transport-Security', 'max-age=31536000');
  resp.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  resp.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google-analytics.com; font-src 'self'; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; frame-src https://challenges.cloudflare.com; form-action 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'" +
      (https ? '; upgrade-insecure-requests' : ''),
  );
  if (!indexable) resp.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return resp;
}
function acceptsLiveEnquiries(env: Env, host: string) {
  return env.PUBLIC_LAUNCH === 'live' && env.SITE_ENV === 'production' && host === origin.hostname;
}
function registry(env: Env, host: string) {
  return env.ENQUIRIES.getByName(acceptsLiveEnquiries(env, host) ? 'enquiries' : 'preview:' + host);
}
function redirect(url: URL, path: string, status = 301) {
  const next = new URL(url);
  next.pathname = path;
  return Response.redirect(next.href, status);
}
async function readInput(request: Request) {
  if (Number(request.headers.get('content-length') || 0) > 12288) throw 413;
  const reader = request.body?.getReader();
  if (!reader) throw 400;
  const chunks: Uint8Array[] = [];
  let length = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > 12288) {
      await reader.cancel();
      throw 413;
    }
    chunks.push(value);
  }
  const text = new TextDecoder().decode(Uint8Array.from(chunks.flatMap((c) => [...c])));
  const ct = (request.headers.get('content-type') || '').split(';')[0].trim();
  if (ct === 'application/json') {
    const o = JSON.parse(text);
    if (!o || typeof o !== 'object' || Array.isArray(o)) throw 400;
    return o as Record<string, unknown>;
  }
  if (ct === 'application/x-www-form-urlencoded') return Object.fromEntries(new URLSearchParams(text));
  throw 415;
}
async function tokenCheck(secret: string, token: unknown, id: string, host: string) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token, idempotency_key: id }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw 503;
  const x = (await r.json()) as { success: boolean; hostname: string; action: string };
  return x.success && x.hostname === host && x.action === 'enquiry';
}
function secureForm(
  response: Response,
  env: Env,
  data: Record<string, unknown> = {},
  message = '',
  invalidField?: string,
) {
  const transform = new HTMLRewriter();
  const now = Date.now();
  const defaults: Record<string, string> = { requestId: crypto.randomUUID() };
  for (const k of [
    'requestId',
    'name',
    'contact',
    'date',
    'topic',
    'method',
    'time',
    'message',
    'propertyType',
    'locality',
  ]) {
    const v = data[k];
    if (typeof v === 'string' && v.length <= 800) defaults[k] = v;
  }
  if (!validId(defaults.requestId)) defaults.requestId = crypto.randomUUID();
  for (const k of ['requestId', 'name', 'date', 'contact', 'locality'])
    transform.on('input[name="' + k + '"]', {
      element(e) {
        if (defaults[k]) e.setAttribute('value', defaults[k]);
        if (k === 'date') {
          e.setAttribute('min', dateInIndia());
          e.setAttribute('max', dateInIndia(new Date(now + 365 * 86400000)));
        }
      },
    });
  for (const k of ['topic', 'method', 'time', 'propertyType'])
    if (defaults[k])
      transform.on('select[name="' + k + '"] option', {
        element(e) {
          if (e.getAttribute('value') === defaults[k]) e.setAttribute('selected', '');
          else e.removeAttribute('selected');
        },
      });
  if (defaults.message)
    transform.on('textarea[name="message"]', {
      element(e) {
        e.setInnerContent(defaults.message);
      },
    });
  if (message)
    transform.on('.form-status', {
      element(e) {
        e.setAttribute('data-error', '');
        e.setInnerContent(message);
      },
    });
  if (invalidField) {
    const statusId =
      data.source === 'property' ? 'property-enquiry-status' : 'appointment-enquiry-status';
    transform.on('.enquiry-form [name="' + invalidField + '"]', {
      element(e) {
        if (e.getAttribute('type') === 'hidden') return;
        e.setAttribute('aria-invalid', 'true');
        e.setAttribute('autofocus', '');
        const descriptions = e.getAttribute('aria-describedby');
        e.setAttribute('aria-describedby', descriptions ? descriptions + ' ' + statusId : statusId);
      },
    });
  }
  if (env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET && /^[\w-]+$/.test(env.TURNSTILE_SITE_KEY)) {
    transform
      .on('#turnstile', {
        element(e) {
          e.setAttribute('class', 'cf-turnstile');
          e.setAttribute('data-sitekey', env.TURNSTILE_SITE_KEY!);
          e.setAttribute('data-action', 'enquiry');
        },
      })
      .on('head', {
        element(e) {
          e.append(
            '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>',
            { html: true },
          );
        },
      });
  }
  return transform.transform(response);
}
async function pageAsset(request: Request, env: Env, path: string) {
  return env.ASSETS.fetch(new Request(new URL(path, request.url), { method: 'GET' }));
}
async function submit(request: Request, env: Env, ctx: ExecutionContext) {
  const url = new URL(request.url),
    html = !request.headers.get('accept')?.includes('application/json');
  let fields: Record<string, unknown> = {};
  async function fail(code: number, reason = errors[code], field?: string) {
    if (html && ![403, 405, 413, 415].includes(code)) {
      const page = secureForm(
        await pageAsset(
          request,
          env,
          fields.source === 'property' ? '/index.html' : '/appointment/index.html',
        ),
        env,
        fields,
        reason,
        field,
      );
      const r = new Response(page.body, { status: code, headers: page.headers });
      r.headers.set('Cache-Control', 'no-store');
      return r;
    }
    return Response.json(
      { accepted: false, error: reason, field },
      {
        status: code,
        headers: {
          'Cache-Control': 'no-store',
          ...(code === 405 ? { Allow: 'POST' } : {}),
          ...(code === 429 ? { 'Retry-After': '600' } : {}),
        },
      },
    );
  }
  if (request.method !== 'POST') return fail(405);
  if (request.headers.get('origin') !== url.origin) return fail(403);
  if (!permitsEnquiryForm(env, url.hostname))
    return fail(503, 'This preview has a read-only enquiry form.');
  try {
    fields = await readInput(request);
  } catch (e) {
    return fail(typeof e === 'number' ? e : 400);
  }
  if (fields.website) return fail(400);
  let data: Enquiry;
  try {
    data = validate(fields);
  } catch (e) {
    return fail(400, (e as Error).message, e instanceof EnquiryFieldError ? e.field : undefined);
  }
  try {
    if (Boolean(env.TURNSTILE_SITE_KEY) !== Boolean(env.TURNSTILE_SECRET)) return fail(503);
    if (
      env.TURNSTILE_SECRET &&
      !(await tokenCheck(
        env.TURNSTILE_SECRET,
        fields['cf-turnstile-response'],
        data.requestId,
        url.hostname,
      ))
    )
      return fail(400, 'Verification expired. Complete it again and resubmit.');
    const testPreview = !acceptsLiveEnquiries(env, url.hostname);
    if (testPreview) data.test = true;
    const box = registry(env, url.hostname);
    const saved = await box.save(data, request.headers.get('CF-Connecting-IP') || 'local', testPreview);
    if (saved.code >= 400) return fail(saved.code);
    if (!testPreview && env.SHEETS_SECRET && env.SHEETS_WEBHOOK && !saved.duplicate)
      ctx.waitUntil(box.flush().catch(() => {}));
    const ref = reference(data.requestId);
    const cookie =
      receiptName(url) +
      '=' +
      data.requestId +
      '; Path=/; HttpOnly; SameSite=Lax; Max-Age=900' +
      (receiptName(url).startsWith('__Host-') ? '; Secure' : '');
    const headers = { 'Set-Cookie': cookie, 'Cache-Control': 'no-store' };
    return html
      ? new Response(null, { status: 303, headers: { ...headers, Location: '/thank-you' } })
      : Response.json(
          { accepted: true, reference: ref, duplicate: saved.duplicate, test: data.test },
          { status: saved.code, headers },
        );
  } catch {
    return fail(503);
  }
}
async function handle(request: Request, env: Env, ctx: ExecutionContext) {
  const url = new URL(request.url);
  const gtmId = 'GTM-KHPJK2XD';
  const path = url.pathname,
    canonical = url.hostname === origin.hostname,
    preview = env.SITE_ENV === 'staging' || !canonical;
  if (
    url.hostname === 'www.' + origin.hostname ||
    (url.protocol === 'http:' && !loopback(url.hostname))
  ) {
    url.protocol = 'https:';
    if (url.hostname === 'www.' + origin.hostname) url.hostname = origin.hostname;
    return Response.redirect(url.href, 301);
  }
  if (canonical && (env.PUBLIC_LAUNCH !== 'live' || env.SITE_ENV !== 'production')) {
    const response = await holdingResponse(request, env);
    if (path !== '/' || !response.body || !response.ok || preview) return common(response, false);
    const html = new HTMLRewriter().on('body', {
      element(e) {
        e.setAttribute('data-gtm', gtmId);
      },
    });
    return common(html.transform(response), false);
  }
  if (path === '/api/enquiries')
    return common(await submit(request, env, ctx), false, url.protocol === 'https:');
  if (!['GET', 'HEAD'].includes(request.method))
    return common(
      new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } }),
      false,
    );
  if (preview && path === '/robots.txt') {
    const response = common(closedCrawlResponse(path), false, url.protocol === 'https:');
    return request.method === 'HEAD' ? new Response(null, response) : response;
  }
  const cleanPath =
    path
      .replace(/\/{2,}/g, '/')
      .replace(/\/$/, '')
      .replace(/\/index\.html$/, '') || '/';
  const destination = Object.hasOwn(aliases, cleanPath) ? aliases[cleanPath] : cleanPath;
  if (destination !== path)
    return common(redirect(url, destination), !preview, url.protocol === 'https:');
  const isAsset = /\.[a-z\d]{1,8}$/i.test(path);
  const blocked = /(?:^|\/)\./.test(path) || /\.(?:map|env|ts|tsx|lock|gs|toml|jsonc)$/i.test(path);
  let r =
    blocked || path === '/404' || path === '/404.html' || path === '/coming-soon.html'
      ? new Response(null, { status: 404 })
      : await pageAsset(request, env, isAsset ? path : (path === '/' ? '' : path) + '/index.html');
  if (r.status === 404) {
    const page = await pageAsset(request, env, '/404.html');
    r = new Response(page.body, { status: 404, headers: page.headers });
  }
  if (r.status === 200 && !isAsset) {
    const trans = new HTMLRewriter();
    if (preview)
      trans.on('meta[name="robots"]', {
        element(e) {
          e.setAttribute('content', 'noindex,nofollow');
        },
      });
    if (!preview)
      trans.on('body', {
        element(e) {
          e.setAttribute('data-gtm', gtmId);
          if (env.GA4_ID && /^G-[A-Z0-9]+$/.test(env.GA4_ID)) e.setAttribute('data-ga', env.GA4_ID);
        },
      });
    if (path === '/appointment' || path === '/') {
      const topic = url.searchParams.get('topic') || '';
      r = secureForm(
        r,
        env,
        path === '/appointment' && offerings.some((o) => o.slug === topic) ? { topic } : {},
      );
    }
    if (path === '/thank-you') {
      const prefix = receiptName(url) + '=';
      const id = (request.headers.get('cookie') || '')
        .split(';')
        .map((s) => s.trim())
        .find((c) => c.startsWith(prefix))
        ?.slice(prefix.length);
      if (id && validId(id) && (await registry(env, url.hostname).exists(id)))
        trans
          .on('#receipt-copy', {
            element(e) {
              e.setInnerContent(
                acceptsLiveEnquiries(env, url.hostname)
                  ? 'Your enquiry is saved. The practice will review your request. An appointment or order is confirmed separately.'
                  : 'Your preview enquiry was saved in the test register. No appointment or message was sent to the practice.',
              );
            },
          })
          .on('#receipt-ref', {
            element(e) {
              e.setInnerContent('Your reference is ' + reference(id));
            },
          });
    }
    r = trans.transform(r);
  }
  const response = common(
    r,
    canonical && !preview && r.ok && !['/appointment', '/thank-you', '/404'].includes(path),
    url.protocol === 'https:',
  );
  if (path === '/' || path === '/appointment' || path === '/thank-you')
    response.headers.set('Cache-Control', 'private, no-store');
  else if (path.startsWith('/assets/'))
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  else if (!isAsset) response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  return request.method === 'HEAD' ? new Response(null, response) : response;
}
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    try {
      return await handle(request, env, ctx);
    } catch {
      return common(
        new Response('The site is temporarily unavailable. Please try again.', {
          status: 503,
          headers: { 'Cache-Control': 'no-store' },
        }),
        false,
      );
    }
  },
};
