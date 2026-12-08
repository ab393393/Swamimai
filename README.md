# Swamimai Vaastu

Swamimai Vaastu is a consultation practice in Thane West. The site covers twelve consultations and two product collections. Visitors can choose a topic and request a preferred date and time in India. The practice confirms availability and fees personally.

## Preview and launch

[Review the full website on workers.dev](https://swamimai-vaastu.abhishek-bhole123.workers.dev/). The custom domain [swamimaivaastu.com](https://swamimaivaastu.com/) shows a branded coming-soon page. The preview form is available for testing with sample details and writes to its own private test register. The public domain accepts no enquiries while held.

Changes pushed to the `staging` branch build on a [separate Cloudflare preview](https://staging-swamimai-vaastu.abhishek-bhole123.workers.dev/). Cloudflare Access asks reviewers to sign in there. The review link above opens the current full-site snapshot without a sign-in.

The release is controlled by `PUBLIC_LAUNCH` in `wrangler.jsonc`. Keep it at `coming-soon` while reviewing the site. When the practice approves publication, promote the reviewed revision and set the production value to `live` in one release. Verify the custom domain after that deployment.

## Run locally

Use Node 22.13 or later and npm. From the repository root:

```sh
npm ci
npm run check
npm run lint
npm test
npm run dev
```

Open http://localhost:8791. Wrangler builds the pages and runs the Worker and its private SQLite-backed Durable Object. `npm run build` produces a static, crawlable HTML document for every route. A static file server can preview the layout. The Worker is required for enquiry receipts, redirects and security headers.

## Operations

| Area | Where to work |
| --- | --- |
| Approved business details, public links, hours, closures | `src/profile.ts` |
| Service and product descriptions, preparation, FAQs and relationships | `src/offerings.ts` |
| Journal articles, general FAQs and policies | `src/journal.ts`, `src/information.ts` |
| Pages, brand, booking, gallery and responsive styling | `src/pages.tsx`, `src/home.tsx`, `src/components.tsx`, `src/booking.tsx`, `src/styles.css` |
| Worker, private register, storage and integration bindings | `worker/`, `wrangler.jsonc` |
| Marketing plan and verified/unverified launch items | [Marketing](docs/MARKETING.md) · [Checklist and evidence](docs/CHECKLIST.md) |
| Hosting, receipts, private Google Sheets delivery and rollback | [Operations](docs/OPERATIONS.md) |
| Complete file list | [Release files](docs/FILES.md) |

## Verification

```sh
npm run build
npm run format
npm run check
npm run lint
npm test
npx playwright install chromium
npm run e2e
npm audit
npx wrangler deploy --dry-run
```

Use `CHROME_PATH` for an existing Chromium executable, or `WEB_ENGINE=firefox` and `WEB_ENGINE=webkit` with the matching Playwright browsers installed. Each test run uses an isolated local register. The 3D model is an optional download launched from the gallery.

Production is the Cloudflare Worker named `swamimai-vaastu`. The intended canonical address is https://swamimaivaastu.com. Search indexing is restricted to that hostname. The alternate deployment address is https://swamimai-vaastu.abhishek-bhole123.workers.dev.
