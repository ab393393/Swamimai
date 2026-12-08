# Release checklist and verification

Review date: 2 December 2026. **Passed** means there is implementation or test evidence in the stated environment. **Requires Configuration** identifies an account setting or a confirmed business input. **Pending** identifies an unverified result. **Failed** identifies an observed unmet test. **Not Applicable** identifies a feature this enquiry-only website does not offer.

## 1–4. Inputs, design, interactions and platform

| Checklist item | Status | Evidence or remaining work |
| --- | --- | --- |
| Existing repository, deployments and VBK reference | Passed | Reviewed starter HTML, Wrangler configuration and Git history. Inspected the working VBK project, its enquiry flow and marketing reference before changing Swamimai. |
| Animate, Animation Vocabulary, Apple Design, Find Animation Opportunities, UI UX Pro Max and Emil Kowalski references | Passed | Verified the installed design resources, reviewed the source and applied their typography, motion and accessibility guidance. |
| nnnimate MCP | Failed | The advertised endpoint returned HTTP 503 during the implementation check. No live MCP integration is assumed. |
| Apple/HIG, Awwwards, Godly, Mobbin, 21st.dev, Aceternity UI, Magic UI, React Bits, nnnimate and Webild design references | Passed | Used as visual and interaction references. The actual interface uses the practice's supplied wordmark, ivory, gold and terracotta palette and original layouts. |
| GSAP, ScrollTrigger, Motion, Lenis, Three.js and React Three Fiber | Passed | The gallery has scoped scroll animation; Lenis handles its optional return action. Only requesting the 3D study downloads the large renderer. The navigation uses Motion. |
| Diagonal gallery, scroll transitions, parallax, microinteractions, helpful field disclosure, festive calendar and reduced motion | Passed | Gallery supports swiping, arrows, thumbnails, keyboard and a native fallback. The appointment form uses a platform date picker, exact-date highlights, scheduling help and validation. |
| React, TypeScript, Tailwind, Vite, Node, npm, Git, GitHub and Cloudflare Workers | Passed | Locked npm dependency tree and a prerendered React build. Wrangler packages the static assets, Worker and private database binding. |
| Staging and production configuration and automatic Git deployment | Passed | Separate Worker environment bindings; an existing Cloudflare Git build integration watches main. Check the release commit and remote deployment separately. |
| Production custom domain and preview-first routing | Passed | Cloudflare build 007603bc deployed the holding page. The apex and www served it, a direct service link returned visitors to it, and the stable workers.dev appointment page displayed the test-mode notice. |

## 5–6. Usability and technical SEO

| Checklist item | Status | Evidence or remaining work |
| --- | --- | --- |
| Navigation, clickable home logo, mobile menu, footer links, custom 404, current copyright and branded icons | Passed | Browser tests exercise navigation, links/fragments, favicon assets, custom error route and keyboard menu. Footer year is generated at build time and refreshed in the browser. |
| Mobile overflow, layout, spacing, typography, sticky enquiry CTA, button and form states | Passed | Responsive tests at 320, 390, 768 and 1440 px, plus visual captures. Homepage dock appears after the first enquiry button leaves view. Finder has an empty state; submissions and optional graphics have loading/error states. |
| WCAG checks, keyboard interaction and colour contrast | Passed | Axe screened ten representative page templates against WCAG A/AA tags. Manual and scripted keyboard checks include menu, gallery, form and focus. A full manual conformance review is pending. |
| Responsive browser compatibility | Passed | Local Chromium, Firefox and WebKit suites each passed all six browser and endpoint checks. See QA evidence below for exact engine coverage and limitations. |
| Tap-to-call, clickable public email and WhatsApp | Requires Configuration | Markup and event handlers are available in ContactChannels. Approved business numbers and inbox are needed for public links. Google Maps provides a public fallback. |
| Static prerendering, robots.txt, sitemap.xml, llms.txt, canonical URLs, one H1, unique title/description, semantic HTML and internal links | Passed | The build renders 35 routes including the error page. Playwright traverses all internal links and fragments and validates metadata. |
| Open Graph tags/images, responsive compressed WebP, descriptive alt text and non-critical lazy loading | Passed | Responsive editorial images and local fonts, with a 1200 × 630 social image. The main visual has an early high-priority responsive preload. |
| Clean URLs, appropriate 301s, staging noindex and duplicate-content prevention | Passed | Legacy aliases, slash/index redirects, canonical tags and host-based robots. Private receipt responses are excluded and uncached. |
| Organization, LocalBusiness, Service, FAQ, BlogPosting and BreadcrumbList | Passed | JSON-LD is generated from visible content. Tests parse every graph and check breadcrumb routes and service data. No invented reviews, ratings or address. |
| Individual Product schema, offers or checkout | Not Applicable | Pages represent categories. Introduce genuine individually identified pieces and real offer details before generating item-level markup. |
| Live crawlability, Rich Results Test, Search Console indexing and field Core Web Vitals | Pending | Local checks passed. Production-domain ownership, public results and sufficient real-user traffic are needed for the remaining evidence. |

## 7–11. Content and marketing

| Checklist item | Status | Evidence or remaining work |
| --- | --- | --- |
| SEO, AEO, GEO, local/service intent, CRO, topic clusters, keyword research and competitor analysis | Passed | Dedicated service pages, answer-first FAQs, location context and five original guides. The marketing playbook maps queries, competitors, landing pages and conversion events. Research is qualitative. |
| Search Central, Semrush, Business Profile, Ads, Analytics, Search Console, Schema.org, Rich Results Test, PageSpeed, Clarity and Bing reference documentation | Passed | See [marketing playbook](MARKETING.md) for references and practical use. |
| Google Business Profile management, search engine ownership/submission, Ads campaigns, Clarity and paid-tool reporting | Requires Configuration | Business/marketing accounts, verification and any spending decisions are separate from the website release. No paid advertising changes were made. |
| Home, about, services, individual consultation pages, product pages, gallery, reviews, journal, FAQ, appointment, contact, policies and receipt | Passed | All requested page types have real routes, original copy, metadata and navigation. The reviews page links to the verified Google profile and review form. |
| Full, Name, Mobile and Vedic Numerology; Vastu; Reiki; Lal Kitab; Tarot; Switchwords; Healing Codes; Numero Vastu; Face Reading | Passed | Twelve distinct consultation pages have descriptions, scope, preparation, specific FAQs, related content and a preselected enquiry CTA. |
| Crystals and Rudraksha | Passed | Two enquiry-based product collections explain what details, price and actual photographs to request. |
| Published opening hours, locality, service limits and expectations | Passed | Public practice listing supplies Thane West and daily hours. Policies explain confirmation and the distinction between traditional practices and professional advice. |
| Practitioner identity, qualifications, experience, original practice/stock photographs, published testimonials, service guarantees, pricing, payment methods, social links and confirmed consultation formats | Requires Configuration | Each requires approved, genuine business material. Current imagery is labelled editorial. No fabricated client quotes, promises, inventory or commercial terms. |
| Before-and-after gallery | Not Applicable | No genuine documented transformations with permission were provided. |
| Periodic content reviews and updates | Pending | The marketing playbook contains a review cadence. Actual recurring reviews require an owner and date. |

## 12–13. Enquiries and measurement

| Checklist item | Status | Evidence or remaining work |
| --- | --- | --- |
| Secure endpoint, date/time preferences, available-date range, success/error messages, deduplication, resilient retries and privacy | Passed | Server validators, SQLite transaction, receipt cookie, same-key retry, collision and consent controls. Both JavaScript and plain HTML form paths stored test enquiries in the local Worker. |
| Google Maps, public reviews and fallback contact | Passed | Actual business listing, review link and owner-confirmed locality. The form retains fields on failure and links to contact alternatives. |
| Google Apps Script receiver, Sheets register and Gmail notification integration | Requires Configuration | The private native Google tracker was created and its 12-column layout and status controls were verified. The versioned receiver verifies signed requests, prevents duplicate rows and suppresses test emails. Local tests exercised valid, expired and unsigned requests and verified duplicate and email handling. Requires owner-authorised script deployment, production bindings and a verified inbox. Local storage success is independent of downstream delivery. |
| WhatsApp Business, real email delivery, live end-to-end storage and forwarding | Requires Configuration | A business number and verified notification recipient are necessary. Confirm the receipt against the private register and sheet; do not infer email from a success page. |
| GA4, consent, UTM handling, service engagement, WhatsApp/phone/email clicks, accepted enquiries and development exclusions | Passed | Consent-first code supplies page, form, service and contact events, forwards only allowlisted campaign values, excludes test/duplicate enquiries and runs only on the canonical domain. |
| GA4 key events, Google Ads conversions, appointment confirmations and analytics QA | Requires Configuration | Add the GA4 measurement ID, validate consent and event payloads, then configure Google Ads import. Practitioner confirmation is an offline event tracked with a private status. |

## 14. Security review

| Item | Status | Scope, control or outstanding evidence |
| --- | --- | --- |
| Exposed keys, environment files, Git history, public files, private frontend variables, source maps and PII in logs | Passed | Pattern scan across all starter Git history, current source and emitted files reported no flagged paths. Sensitive environment files are ignored. No public source maps or contact values in application logs. This is a bounded scan. |
| Rotation of discovered credentials | Not Applicable | No exposed credential was detected by the scan. |
| Server validation, XSS protection, SQL parameters, method/content-type/size limits, CSRF and endpoint authorization | Passed | HTML is escaped, SQL statements bind parameters, POST must be same-origin, receipt lookup is private and limited, and no cross-origin API access is granted. |
| SSRF, uploads, spam and rate limiting | Passed | No user-controlled fetch targets or file upload endpoint. The optional outbound delivery accepts only the approved Google script origin/path and validated redirect. Honeypot, idempotency and rate caps are on the server. |
| Turnstile, downstream integration permissions and production secrets | Requires Configuration | Verification code is present. Worker secrets, widget hosts and provider scopes must be provisioned by authorised account owners. |
| Public admin, customer accounts, passwords, role tables, payment processing or public database APIs | Not Applicable | The site has none of these entry points. HTTP-only, secure, same-site receipt cookie is the only site session-style credential. |
| HTTPS, HSTS, CSP, content-type protection, frame protection, referrer and permissions policies, CORS and debug handling | Passed | Worker applies headers, limits frontend script origins and uses generic public errors. All public external resource URLs use HTTPS. Public custom-domain TLS needs its own check. |
| Private SQLite, parameterised queries, personal-data retention and restricted register | Passed | Dedicated binding, transaction-safe idempotency, a 90-day cleanup window and no visitor list/export route. Account permissions and spreadsheet retention require operational review. |
| Dependency audit, unnecessary files, lockfile, component reuse and Dependabot | Passed | Locked, patched tree. Weekly npm Dependabot configuration is present. Browser model and animation code load only where needed. |
| GitHub alert/secret scanning toggles, fine-grained account roles and MFA | Requires Configuration | Account settings were not attested. Site source cannot establish which people have MFA enabled. |
| Cloudflare WAF, DDoS/bot settings, account rate rules, DNSSEC, DNS/TLS details, dashboard Access and registrar access | Requires Configuration | Application controls are present. The account and zone settings need authenticated review. DNS mail records were left alone. |
| Backups and rollback | Pending | [Operations](OPERATIONS.md) covers site rollback and database recovery. A production recovery drill remains outstanding. |

### Security findings

| Severity | Affected file | Impact | Remediation | Verification |
| --- | --- | --- | --- | --- |
| High, development dependency | package-lock.json, Miniflare dependency on ws 8.21.0 | The development WebSocket server could exhaust memory under the conditions in GHSA-37g9-w4hg-h9qr. | Pin ws 8.23.1 under Miniflare and regenerate the lockfile from a clean install. | npm ci and npm audit reported zero known advisories, including development dependencies. The three original audit entries traced to this one advisory. |

References: [upstream advisory](https://github.com/advisories/GHSA-37g9-w4hg-h9qr), [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [OWASP cheat sheets](https://cheatsheetseries.owasp.org/), [GitHub security](https://docs.github.com/en/code-security), [Cloudflare security](https://developers.cloudflare.com/security/).

## 15–17. QA, design and delivery

| Item | Status | Evidence |
| --- | --- | --- |
| TypeScript, ESLint, formatting, npm unit tests, production build and Wrangler packaging | Passed | Reproducible npm scripts and Worker dry run. No generated dist folder or account secret is committed. |
| Broken links, form submission, appointment dates, gallery controls, mobile navigation, reduced motion and browser errors | Passed | Playwright tests run against a real local Worker with SQLite. They cover internal anchors, browser errors, unknown routes, calendar validation, stored receipts, retry behaviour and native HTML submission. |
| Lighthouse lab performance and accessibility | Passed | Local mobile Lighthouse 13.6 was run on the starter and on the illustrated homepage. The initial complete-site run scored 95 performance and 100 for accessibility, best practices and SEO. The final paired run measured LCP 2.87 s compared with 0.63 s on the text-only starter. TBT was 76 ms versus 0 ms and CLS changed from 0 to 0.003. These are lab results, not field measurements. |
| Premium ivory/gold palette, actual oval wordmark, typography, original editorial illustrations, spacing, mobile journey and purposeful motion | Passed | The hero and layout were checked at multiple widths and revised after visual review. The gallery labels illustrations and product pages request genuine piece photographs. |
| Field performance, exhaustive screen-reader conformance, email and third-party tracking verification | Pending | These require real user data, real account settings or additional manual testing. |
| GitHub release and production Worker | Passed | GitHub commit 969e331 deployed successfully as Worker version 3efca163-194b-4a7c-a41d-cc4f42f459ae. Public home, Vastu, crystals and journal pages returned 200. An unknown page returned 404. A labelled production test returned 201, the matching retry returned 200 with duplicate set, and the receipt displayed the original reference. |
| Production domain and preview-first release | Passed | Commit 48045d4 connected the apex via Cloudflare. The apex served the new homepage, services, products, booking, sitemap and real 404. The subsequent owner decision enables a coming-soon page on the main domain and uses the stable workers.dev hostname for review. Live launch is intentionally held. |
| Non-production Git branch build | Passed | Staging commit bf04cd2 triggered Cloudflare build 851ab006, which succeeded and created the staging Preview. An anonymous request to its workers.dev hostname reached Cloudflare Access. The stable workers.dev address serves the full site for public review. |
| Public holding page and isolated test enquiry | Passed | The apex, www and a direct service link all displayed Coming soon. The public enquiry endpoint returned 503 and the robots response disallowed crawling. The stable preview served the full site, its appointment notice and a real 404. A sample enquiry was marked as a test, returned 201 and produced the matching test receipt. A retry returned 200 with the same reference. All six local browser tests passed in each of Chromium, Firefox and WebKit after the holding-page change. |

[Complete changed-file list](FILES.md) · [Operations and rollback](OPERATIONS.md) · [Marketing playbook](MARKETING.md)

## Search content and design revision

| Item | Status | Verification |
| --- | --- | --- |
| Master Google Doc, design references and local competitor research | Passed | Reviewed the source checklist and the public pages of VastuKimaya, Abhiraaj Numerology, Inner Insights and Sansthaan. The marketing playbook maps observations to the actual Swamimai pages and records which metrics need field data. |
| Expanded service and product content | Passed | Fourteen prerendered pages now include a direct answer, practical preparation and natural-language questions. Seven journal guides link back to specific services or collections. The words used in the consultation finder support natural search variants. |
| Crawlable HTML, metadata, social imagery, accessibility and schema | Passed | The static build rendered 37 routes. Browser tests checked canonical tags, H1s, internal links, anchors and representative FAQ markup against visible text. Preview routes return noindex. The ten-template Chromium axe checks passed. |
| Responsive design, motion and appointment calendar | Passed | Reviewed homepage layouts at 390, 768 and 1440 CSS pixels. Browser coverage confirms the homepage outline animation, reduced-motion behavior, keyboard access, month controls, valid date selection and exact Christmas feedback. |
| Performance | Passed | Paired mobile Lighthouse lab runs held at 95 performance and 100 for accessibility, best practices and SEO. LCP measured about 2.93 seconds in both; TBT changed from 0 to 54 ms, and CLS changed from 0.0026 to 0.0003. Field data is pending. |
| Dependency and security regression checks | Passed | The dependency lockfile is unchanged. npm audit reported zero known advisories. Tests continued to pass for endpoint method, origin, body size, duplicate requests, private receipts and blocking public enquiries while held. |
| Public launch, search indexing, Search Console, verified phone, street address and practitioner credentials | Requires Configuration | The main domain is on the coming-soon page while this candidate is reviewed. Publish verified business details and configure account-side search measurement for launch. |

[Revised desktop homepage](evidence/seo-desktop.webp) · [Revised mobile homepage](evidence/seo-mobile.webp)
