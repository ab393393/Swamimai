# Running the website

## Git and Cloudflare

The production Git branch is `main`. Cloudflare Workers Builds deploys the Worker and `dist` assets together with `npx wrangler deploy`. The Wrangler build step runs Vite and statically prerenders all pages. Leave the dashboard build command empty when using this Wrangler configuration to avoid two builds. A paid Pages project is unnecessary.

Develop and review changes on the `staging` Git branch. The Cloudflare Workers Builds non-production command is `npx wrangler preview`. The repository's `previews` configuration gives each branch preview its own enquiry register and excludes production notification credentials. The branch and stable workers.dev sites accept sample enquiries, send no practice notifications and discourage indexing. Local development uses an isolated register. For a separately named staging Worker, `npm run deploy:staging` also defines an environment with no custom domain routes.

Cloudflare built the staging Preview successfully from Git. [Open the staging branch Preview](https://staging-swamimai-vaastu.abhishek-bhole123.workers.dev/) using an account permitted by the existing Cloudflare Access policy. The stable [workers.dev review link](https://swamimai-vaastu.abhishek-bhole123.workers.dev/) serves the current full-site snapshot without a sign-in.

Production declares zone routes for the apex and www. The www host redirects to the apex. The apex already uses Cloudflare nameservers and proxied web records. This route runs the Worker in front of the old parking origin without replacing the DNS record. The staging environment has an empty routes list and never claims the production hostname. If the Git build cannot install the route, an account member with Workers Routes permission can add this exact pattern under the production Worker's Settings → Domains & Routes. While PUBLIC_LAUNCH is coming-soon, the apex serves only the holding page and its visual assets. Deep links return to the holding page, crawlers receive noindex, and the enquiry endpoint returns 503. The full site is served on the stable workers.dev hostname. When approved, switch PUBLIC_LAUNCH to live for a single custom-domain launch. Preserve all Hostinger registration, MX, SPF, DKIM and verification records.

## Reading enquiries

A successful request returns a private receipt after storage completes. The register lives in the `ENQUIRIES` binding, object named `enquiries` for the production host. Only authorised Cloudflare account members can view the SQLite register in Durable Objects tooling. There is no website admin or list endpoint. Cloudflare Data Studio is the fallback when Google delivery is unconfigured.

The `enquiries` table contains a reference, receipt time, status, sync state and the privately stored enquiry. Rows marked `New` need follow-up. Synthetic QA messages starting with `[TEST]` are marked Closed and excluded from notifications and conversions. Dates and times are visitor preferences. Requesting a time window does not reserve it. Apply verified closures in `src/profile.ts`.

The Worker prunes enquiries using a 90-day retention window. Rate counters use keyed short-lived buckets instead of raw network addresses. The private receipt cookie expires in 15 minutes. Additional business records such as correspondence and exported sheets need their own deletion schedule. Restrict access to people who handle enquiries.

## Connect the private Google tracker and optional email

1. Use a private business-owned spreadsheet. Open Extensions → Apps Script in that sheet, install [Code.gs](../integrations/google-sheets/Code.gs) and run `setupRegister` with the owner account. It creates or verifies the Enquiries tab and records its spreadsheet ID in Script Properties. The register checks its headers before accepting new rows.
2. Set `SHEETS_SECRET` in Script Properties to a unique random value held in the owner's password manager. Set `NOTIFY_EMAIL` to the approved practice inbox for notifications. The email contains the reference and a link to the private sheet. Set a daily time-driven trigger for `purgeExpiredRows` if this sheet follows the website's 90-day policy.
3. Deploy the script as a web app executing as the owner. The endpoint must be reachable by the Worker. The receiver authenticates the timestamped payload with a keyed signature. The spreadsheet remains restricted. When changing the receiver, deploy a new script version.
4. Set the production `SHEETS_WEBHOOK` in `wrangler.jsonc` to the deployed script's `/exec` URL. Set the matching `SHEETS_SECRET` as an encrypted Cloudflare Worker secret through the dashboard or with `npx wrangler secret put SHEETS_SECRET`. Keep the signing secret out of Git and both values out of the frontend.
5. Submit one labelled synthetic enquiry. Compare its receipt to the private row, then retry the same request and confirm a single row. For an inbox delivery test, use an owner-approved address and confirm receipt with the owner. Apps Script marks a failed notification for review. It suppresses emails for test records.
6. Previously received rows marked “Register only” remain in Cloudflare. The owner can follow them there. Failed connected deliveries retry with backoff. Review “Needs review” after 12 attempts, correct the binding or recipient, and reconcile by reference before replaying.

## Turnstile, optional measurement and public details

Use a Turnstile widget scoped to the actual public hostnames. Configure both `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET` as Worker bindings. A partial configuration fails closed. Server verification checks both hostname and action. The default endpoint also enforces same-origin POST, allowed fields, a 12 KiB body limit, length limits, idempotency and a six-request cap per ten-minute address bucket.

Set `GA4_ID` only after the business chooses its GA4 property. Controls appear on the privacy page, which the footer links on every page. Measurement is off until the visitor opts in and stays off for testing domains and browser privacy signals. Turn off automatic collection of form contents and enhanced form interactions in the GA property. Only the listed campaign names are forwarded. Keep private search terms, names and contacts out of URLs and tags. Confirm consent and the event payload in DebugView before marking a conversion.

Enter approved public business channels and details in `src/profile.ts`. Compare the website, Google Business Profile and any social listings before publishing. New product listings should identify a genuine individual item, price and availability before enabling Product or Offer markup.

## Backup and rollback

Git versions the site and configuration. A website rollback must preserve the Durable Object binding and database. Use Cloudflare's Worker Versions history to restore a known good version when compatible, or revert the application commit on Git and redeploy with the existing database class. Do not reverse a database migration or delete the namespace as part of a website rollback. For a real system restore, use the SQLite Durable Object's supported point-in-time recovery and rehearse it on isolated test data first. Restrict any spreadsheet backup and apply the same retention policy. Live disaster recovery remains an owner-account verification item.

References: [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/), [Durable Objects storage](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/), [Turnstile verification](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [Apps Script web apps](https://developers.google.com/apps-script/guides/web).
