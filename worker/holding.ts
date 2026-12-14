import type { Env } from './types';

const publicAssets = new Set([
  '/favicon.ico',
  '/images/favicon.png',
  '/images/swamimai-badge.webp',
  '/images/swamimai-badge-192.webp',
  '/brand.css',
  '/images/Logo.webp',
  '/images/still-life-520.webp',
  '/images/still-life-850.webp',
  '/coming-soon.css',
  '/colours.css',
]);

export function closedCrawlResponse(path: '/robots.txt' | '/sitemap.xml'): Response {
  return path === '/robots.txt'
    ? new Response('User-agent: *\nDisallow: /\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      })
    : new Response(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>\n',
        { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
      );
}

export async function holdingResponse(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url),
    path = url.pathname;
  let result: Response;
  if (path === '/api/enquiries')
    result = Response.json(
      { accepted: false, error: 'Website enquiries will open when Swamimai Vaastu launches.' },
      { status: 503, headers: { 'Retry-After': '86400' } },
    );
  else if (!['GET', 'HEAD'].includes(request.method))
    result = new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  else if (path === '/robots.txt' || path === '/sitemap.xml') result = closedCrawlResponse(path);
  else if (path === '/' || publicAssets.has(path) || /^\/assets\/site-[\w-]+\.js$/.test(path)) {
    const asset = await env.ASSETS.fetch(
      new Request(new URL(path === '/' ? '/coming-soon.html' : path, url), { method: 'GET' }),
    );
    result = new Response(asset.body, asset);
  } else if (path.includes('.') || path.startsWith('/api/'))
    result = new Response(null, { status: 404 });
  else result = new Response(null, { status: 302, headers: { Location: '/' } });
  const response = new Response(request.method === 'HEAD' ? null : result.body, result);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}
