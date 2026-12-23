# Approved layout and form update — 2 December 2026

This update supersedes conflicting historical notes below. Original homepage counters (year minus 2002, 10+, 2000+, 5+) and original geographic lists are restored. The 24/7 Support Team card is removed. PIN 390007 is preserved. Emails are sales@ashmitienterprise.com and info@ashmitienterprise.com. Business hours and LocalBusiness structured data agree: Mon–Sat 10 AM–6 PM; Sunday closed.

All enquiry forms share optional callback day and half-hour slots in IST and an optional 300-character requirement with suggestion chips. Native select menus provide platform scrolling. Single-line form controls share heights; the textarea remains taller and resizable. Missing/broken photos use the shared toner illustration. Cartridge availability can explicitly be marked out-of-stock; existing unknown stock is not guessed. Compatibility lists use comma-separated text from all original model arrays.

Formspree still uses the existing configured endpoint. Its recipient must be verified as sales@ashmitienterprise.com in the Formspree account; changing website text does not change external routing. No live email was sent. No deployment performed.

Responsive source fixes were applied; visual browser QA remains outstanding because Chromium was unavailable and its download was blocked. Before publication, check 320/375/390, 768/820, and 1024/1280/1440px widths including dialogs, menus, cards and hover previews.

Run `node scripts/verify-callback.mjs` in addition to the checks below. Callback preferences are not confirmed bookings. Client checks cannot enforce rules on direct third-party endpoint submissions.

---

# Ashmiti Enterprise — updated website

Updated: 2 December 2026

Security refresh: Next.js / eslint-config-next 16.4.6, React / React DOM 19.1.10 and Tailwind 4.3.5. Refreshed package-lock.json; npm audit reports zero known vulnerabilities at verification time. See VERIFICATION.md for current checks and the historical September results.

This ZIP contains the complete Next.js source and public assets. It does not publish changes to your live website or change Google Business Profile. Work in a testing branch or a separate folder first. Keep the original ZIP as your rollback copy.

## Before publishing: three owner checks

1. **Confirm the real public domain.** The supplied code hardcoded `aashmiti.com` in article markup, while contact email uses `ashmitirefilling.com`. Neither proves the current website domain. No domain redirect has been invented. Set `NEXT_PUBLIC_SITE_URL` to the actual public HTTPS origin before building. It must have no path, query string or credentials.
2. **Confirm enquiry receipt.** The supplied Formspree endpoint (`https://formspree.io/f/xovgwkeq`) is retained. Check its account ownership and send one identifiable test enquiry yourself, then verify receipt in the intended inbox. Our tests used mocked responses; no test messages were sent. If this endpoint belongs to the original developer, replace it with the correct endpoint in `.env.local` and rebuild.
3. **Business facts.** Owner-approved hours are Monday–Saturday 10:00–18:00 IST; Sunday closed. Original homepage counters and original section-specific coverage lists are restored. Confirm current catalogue prices, model specifications, stock and commercial terms before publication.

## Run on your computer

Use Node.js 22 or 24 and npm. The framework requires Node.js 20.9 or newer. Open the extracted project folder (the one containing package.json) in Zed or VS Code.

In PowerShell:

```powershell
npm ci
Copy-Item .env.example .env.local
```

Open `.env.local` in your editor. Fill in `NEXT_PUBLIC_SITE_URL` with the actual website origin, including `https://`. Keep the existing Formspree endpoint only if it is yours. There is no need to paste any account password or private API key into these variables.

For local development:

```powershell
npm run dev
```

Open `http://localhost:3000`. Local development works without a configured public domain. A production build intentionally fails if the public domain is missing, to avoid shipping canonical URLs or a sitemap for a guessed domain.

For production verification:

```powershell
npm run lint
npm run typecheck
npm run test:enquiry
npm run build
npm run start
```

Deploy the source using the site's existing Next.js hosting process. Configure the environment values in that hosting service too. This is a Next.js application, not a folder of static HTML files; don't simply upload `src` to an ordinary static web host.

`NEXT_PUBLIC_*` values are built into the application. Changing the public origin or Formspree endpoint requires a rebuild. Keep `.env.local` out of Git. `.env.example` contains no secret.

## Redirects — exact mapping

| Old URL | Destination |
| --- | --- |
| `/services/service1` | `/services/remanufactured-cartridge` |
| `/services/service2` | `/services/refurbished-products` |
| `/services/service3` | `/services/printer-it-equipment` |
| `/services/service4` | `/services/printer-amc` |

- `redirects.json` is the mapping used by the exported `next.config.ts` configuration.
- Each old page also contains a permanent redirect as a fallback. It no longer contains the full service content.
- Full content now lives in the descriptive destination page. Destinations do not redirect back to old paths.
- Next.js sends **308 Permanent Redirect**, which is its permanent-redirect status. The normal old URLs redirect directly to their destination, retaining query parameters.
- An old URL ending in `/` may first receive Next.js's standard trailing-slash cleanup, followed by the service redirect. This is expected and was tested for completion without a loop.
- Only preferred destination URLs appear in the sitemap and canonical tags.
- Existing blog URLs `/blog/1` through `/blog/6` are retained.
- No www/non-www or cross-domain redirects were added. Those require the confirmed domain and hosting configuration.
- Check any existing hosting-level redirects before deployment so they do not point destination pages back to the old URLs.

## What changed

### SEO and indexing

- Added unique page metadata, canonical URLs and social-sharing metadata for the homepage, About, Services, Contact, four service pages, six articles and three support pages.
- Added `metadataBase` based on the configured public origin.
- Added `/sitemap.xml` with 18 preferred page URLs and `/robots.txt`.
- Added business structured data using the existing name, address and contact details; no invented opening hours, ratings or certification.
- Added service and breadcrumb structured data, and corrected article structured data with absolute image and page URLs.
- Main homepage heading is complete in the initial HTML, rather than starting as an empty typewriter animation.
- Optional Search Console verification token is supported through `GOOGLE_SITE_VERIFICATION`.
- Public test deployments can use `SITE_NOINDEX=true` before building; use `false` for the real public website. A noindex setting is not access control.

### Enquiries and navigation

- Quote, contact and client enquiry forms now share the real Formspree submission implementation.
- Success requires acknowledgement; failure retains the entered details and shows phone/email alternatives.
- Added pending state, duplicate-click prevention, a honeypot field and a timeout. Timeouts tell visitors delivery could not be confirmed rather than claiming failure or success definitively.
- Forms retain native action/method fallback when JavaScript is unavailable.
- Accessible native modal dialogs support keyboard focus, Escape and an explicit close button.
- Added labels, field length limits, equipment model, quantities and callback preference. The selected service is now submitted as a named form field.
- A successful JavaScript submission emits `ashmiti:enquiry-success` with only the form source; it sends no personal data to analytics. No analytics account is connected by this ZIP.
- Homepage blog links now open matching articles; the all-guides link works.
- Repaired service, product enquiry and rental buttons; removed nested button/link markup.
- Added `/support/faq`, `/support/warranty` and `/support/returns` with enquiry guidance. These do not invent a universal warranty period, refund promise or binding policy.
- Removed inactive newsletter signup and unverified social profile links. Removed dead generic legal-policy links rather than inventing legal terms. The actual business should supply any required approved policies.
- Corrected the products anchor, missing payment-terms target and missing local image references.

### Content and business information

- Removed both ISO certification claims.
- Replaced unverified testimonial cards with an enquiry section. Original testimonial source remains in the original uploaded ZIP.
- Customer logo sections are not rendered pending confirmation. Their original components and image assets remain in this updated source so the owner can restore approved endorsements.
- Replaced contradictory customer/team/coverage counters and several unsubstantiated performance, savings, warranty and round-the-clock support promises in active pages.
- Retained the existing business identity and contact details. Central public details live in `src/lib/business.ts`.
- Hours now use the owner-approved Monday–Saturday 10:00–18:00 IST schedule; Sunday closed.
- Added distinct buying and service guidance for each of the four service pages.
- Rewrote all six short articles with practical guidance and matching homepage/list/detail content from one source. Original publication dates are retained; the substantial content update is dated 10 September 2026. Reading times are based on the new text.
- Catalogue prices and specifications from the supplied project were not independently re-priced or verified with manufacturers. The catalogue now asks customers to confirm those details in the quotation. No product availability, offer prices or review ratings were added to structured data.

### Performance and maintenance

- Replaced four Google font-family downloads with three locally supplied Poppins weights, retaining the existing green/white visual theme. Font appearance changes slightly.
- Industry images now use Next.js image optimization and responsive sizes.
- About video no longer autoplays; it has a valid poster, controls and deferred loading.
- Added reduced-motion CSS and stopped automatic hero rotation for users requesting reduced motion.
- Removed footer client-side year state and fixed lint issues introduced by the updated framework lint rules.
- December security refresh: Next.js and matching Next lint configuration 16.4.6, React/React DOM 19.1.10, Tailwind CSS and its PostCSS integration 4.3.5; compatible dependency audit fixes are captured in the lockfile.
- Kept the existing Next.js architecture, route names, catalogue assets and package manager. Backup/unused components are retained unless specifically replaced; they are not evidence of what is rendered on the public site.

## Repeat the route tests

After building, the standalone verifier starts a temporary local production server, tests it and stops that server. Port 3101 must be free. Export the same public origin used in the build because this standalone Node script does not load `.env.local` automatically:

```powershell
$env:NEXT_PUBLIC_SITE_URL = (Get-Content .env.local | Where-Object { $_ -match '^NEXT_PUBLIC_SITE_URL=' }) -replace '^NEXT_PUBLIC_SITE_URL=', ''
npm run verify:production
```

Tests cover redirects, tracking query parameters, trailing slashes, destination status codes, sitemap membership, canonical URLs, unique titles, one main heading per page, parseable structured data, local navigation/anchors and expected 404s. They assume `SITE_NOINDEX=false` in the tested production build.

`npm run test:enquiry` tests acknowledged delivery, 422/500 failures, invalid/uncertain responses, network failure and endpoint validation entirely with mocks.

## What still needs a live account or deployment

- Actual Google indexing, Search Console ownership, sitemap submission and Google Business Profile changes.
- Real enquiry delivery and Formspree account configuration/spam settings.
- Mobile browser interaction and measured Core Web Vitals/PageSpeed on the deployed site. No browser visual QA or live traffic measurement was performed for this ZIP.
- Verification of the Maps result/pin, business hours, real client endorsements, stock, catalogue prices and approved commercial/privacy terms.

No ranking score or first-page position is promised. After publication, use Search Console and genuine enquiry counts to measure the effect.
