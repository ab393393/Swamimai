import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pages, content, graph, socialImage, type Page } from '../src/pages';
import { profile } from '../src/profile';
import { HoldingPage } from '../src/holding';
const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'));
const script = '/' + manifest['src/client.ts'].file;
const styleEntry = manifest['src/styles.css'];
const style = '/' + styleEntry.file;
const themeColor = readFileSync('public/colours.css', 'utf8').match(
  /^\s*--ivory: (#[\da-f]{6});/im,
)?.[1];
if (!themeColor) throw new Error('The colour palette is missing its ivory theme colour.');
const headingFont = (styleEntry.assets as string[] | undefined)?.find((asset) =>
  asset.includes('cormorant-garamond-latin-500-normal'),
);
const indexablePages = pages.filter((page) => !page.noindex);
function write(name: string, body: string) {
  const filename = join('dist', name);
  mkdirSync(dirname(filename), { recursive: true });
  writeFileSync(filename, body);
}
function document(p: Page) {
  const url = profile.origin + p.path;
  const title = p.title + ' | ' + profile.name;
  const image = socialImage(p.photo);
  return (
    '<!doctype html>' +
    renderToStaticMarkup(
      <html lang="en-IN">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
          <title>{title}</title>
          <meta name="description" content={p.desc} />
          <meta name="theme-color" content={themeColor} />
          <meta name="robots" content={p.noindex ? 'noindex,nofollow' : 'index,follow'} />
          <link rel="canonical" href={url} />
          <link rel="icon" type="image/png" href="/images/favicon.png" />
          <link rel="apple-touch-icon" href="/images/favicon.png" />
          <link rel="manifest" href="/site.webmanifest" />
          <meta property="og:type" content={p.path.startsWith('/blog/') ? 'article' : 'website'} />
          <meta property="og:site_name" content={profile.name} />
          <meta property="og:locale" content="en_IN" />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={p.desc} />
          <meta property="og:url" content={url} />
          <meta property="og:image" content={image.url} />
          <meta property="og:image:type" content={image.type} />
          <meta property="og:image:width" content={String(image.width)} />
          <meta property="og:image:height" content={String(image.height)} />
          <meta property="og:image:alt" content={image.alt} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:image" content={image.url} />
          <meta name="twitter:image:alt" content={image.alt} />
          {headingFont && (
            <link rel="preload" href={'/' + headingFont} as="font" type="font/woff2" crossOrigin="" />
          )}
          <link rel="stylesheet" href={style} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(graph(p)).replace(/</g, '\\u003c') }}
          />
          <script type="module" src={script} />
        </head>
        <body data-page={p.path}>{content(p)}</body>
      </html>,
    )
  );
}
for (const p of pages)
  write(
    p.path === '/404' ? '404.html' : p.path.slice(1) + (p.path === '/' ? '' : '/') + 'index.html',
    document(p),
  );
write(
  'sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    indexablePages.map((p) => '<url><loc>' + profile.origin + p.path + '</loc></url>').join('\n') +
    '</urlset>',
);
write(
  'robots.txt',
  'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' + profile.origin + '/sitemap.xml\n',
);
const resourceSections: [string, (page: Page) => boolean][] = [
  ['About the practice', (p) => !/^\/(services|products|blog)(\/|$)/.test(p.path)],
  ['Consultations', (p) => /^\/services(\/|$)/.test(p.path)],
  ['Crystals and Rudraksha', (p) => /^\/products(\/|$)/.test(p.path)],
  ['Journal', (p) => /^\/blog(\/|$)/.test(p.path)],
];
write(
  'llms.txt',
  '# Swamimai Vaastu\n\n> An independent consultation practice in Thane West, Maharashtra. Products are available by enquiry. Contact the practice to confirm availability, fees and session arrangements.\n\n' +
    resourceSections
      .map(([heading, includes]) =>
        [
          '## ' + heading,
          ...indexablePages.filter(includes).map((p) => {
            const label = p.label.replace(/[[\]]/g, '\\$&');
            return '- [' + label + '](' + profile.origin + p.path + '): ' + p.desc;
          }),
        ].join('\n'),
      )
      .join('\n\n') +
    '\n',
);
write(
  'site.webmanifest',
  JSON.stringify({
    name: profile.name,
    short_name: profile.name,
    start_url: '/',
    display: 'browser',
    background_color: themeColor,
    theme_color: themeColor,
    icons: [{ src: '/images/favicon.png', sizes: '128x128', type: 'image/png' }],
  }),
);
write('coming-soon.html', '<!doctype html>' + renderToStaticMarkup(<HoldingPage script={script} />));
rmSync('dist/.vite', { recursive: true });
console.log('Rendered ' + pages.length + ' routes with crawlable HTML.');
