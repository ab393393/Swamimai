import express, { type Request, type Response } from 'express';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { EnquiryFieldError, reference, validId, validate } from './src/enquiry';

const distDir = resolve('dist');
const port = Number(process.env.PORT) || 3000;
const receiptCookie = 'sv-local-receipt';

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

// In-memory enquiry register replacing the Cloudflare Durable Object for preview execution.
const enquiryStore = new Map<string, { payload: string; received: number }>();
const rateLimits = new Map<string, { timestamp: number; count: number }>();

function readCookie(header: string | undefined, name: string): string | undefined {
  if (!header) return undefined;
  const prefix = `${name}=`;
  for (const part of header.split(';')) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return trimmed.slice(prefix.length);
    }
  }
  return undefined;
}

const app = express();
app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
});
app.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send('User-agent: *\nDisallow: /\n');
});
app.use(express.json({ limit: '12kb' }));
app.use(express.urlencoded({ extended: false, limit: '12kb' }));

app.post('/api/enquiries', (req: Request, res: Response) => {
  const wantsJson = Boolean(req.headers.accept?.includes('application/json'));
  const fields = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
    string,
    unknown
  >;

  const fail = (code: number, reason = errors[code], field?: string) => {
    res.setHeader('Cache-Control', 'no-store');
    if (code === 405) res.setHeader('Allow', 'POST');
    if (code === 429) res.setHeader('Retry-After', '600');
    if (wantsJson) {
      return res.status(code).json({ accepted: false, error: reason, field });
    }
    return res.status(code).type('text/plain').send(reason);
  };

  if (fields.website) return fail(400);

  let data;
  try {
    data = validate(fields);
  } catch (err) {
    return fail(
      400,
      (err as Error).message,
      err instanceof EnquiryFieldError ? err.field : undefined,
    );
  }

  const now = Date.now();
  const payload = JSON.stringify(data);
  const existing = enquiryStore.get(data.requestId);
  let statusCode = 201;
  let duplicate = false;

  if (existing) {
    if (existing.payload !== payload) return fail(409);
    statusCode = 200;
    duplicate = true;
  } else {
    const ip = req.ip || 'local';
    const bucket = Math.floor(now / 600000);
    const rateKey = `${ip}|${bucket}`;
    const entry = rateLimits.get(rateKey);
    if (entry && entry.count >= 6) return fail(429);
    rateLimits.set(rateKey, { timestamp: now, count: (entry?.count || 0) + 1 });
    enquiryStore.set(data.requestId, { payload, received: now });
  }

  const ref = reference(data.requestId);
  res.cookie(receiptCookie, data.requestId, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 900 * 1000,
  });
  res.setHeader('Cache-Control', 'no-store');

  if (!wantsJson) {
    return res.redirect(303, '/thank-you');
  }

  return res.status(statusCode).json({
    accepted: true,
    reference: ref,
    duplicate,
    test: true,
  });
});

app.all('/api/enquiries', (_req: Request, res: Response) => {
  res.setHeader('Allow', 'POST');
  res.setHeader('Cache-Control', 'no-store');
  res.status(405).json({ accepted: false, error: errors[405] });
});

// Serve static assets (JS, CSS, images, webmanifest, etc.) from dist/
app.use(
  express.static(distDir, {
    index: false,
    redirect: false,
    fallthrough: true,
  }),
);

app.get('*', (req: Request, res: Response) => {
  const rawPath = req.path;
  const cleanPath =
    rawPath
      .replace(/\/{2,}/g, '/')
      .replace(/\/$/, '')
      .replace(/\/index\.html$/, '') || '/';

  if (Object.hasOwn(aliases, cleanPath)) {
    return res.redirect(301, aliases[cleanPath]);
  }

  if (cleanPath !== rawPath && !/\.[a-z\d]{1,8}$/i.test(rawPath)) {
    return res.redirect(301, cleanPath);
  }

  const blocked =
    /(?:^|\/)\./.test(rawPath) ||
    /\.(?:map|env|ts|tsx|lock|gs|toml|jsonc)$/i.test(rawPath) ||
    rawPath === '/404' ||
    rawPath === '/404.html' ||
    rawPath === '/coming-soon.html';

  if (!blocked) {
    const htmlFile =
      cleanPath === '/' ? join(distDir, 'index.html') : join(distDir, cleanPath.slice(1), 'index.html');
    if (existsSync(htmlFile)) {
      let html = readFileSync(htmlFile, 'utf8');
      if (cleanPath === '/thank-you') {
        const id = readCookie(req.headers.cookie, receiptCookie);
        if (id && validId(id) && enquiryStore.has(id)) {
          html = html
            .replace(
              /(<p[^>]*id="receipt-copy"[^>]*>)[\s\S]*?(<\/p>)/,
              '$1Your preview enquiry was saved in the local test register. No appointment or message was sent to the practice.$2',
            )
            .replace(
              /(<[^>]*id="receipt-ref"[^>]*>)[\s\S]*?(<\/[^>]+>)/,
              `$1Your reference is ${reference(id)}$2`,
            );
        }
      }
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).type('text/html').send(html);
    }
  }

  const notFoundFile = join(distDir, '404.html');
  if (existsSync(notFoundFile)) {
    return res.status(404).type('text/html').send(readFileSync(notFoundFile, 'utf8'));
  }
  return res.status(404).type('text/plain').send('Not found');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Swamimai Vaastu server listening on http://0.0.0.0:${port}`);
});
