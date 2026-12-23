# Footer address and enquiry routing review — 2 December 2026

Footer address now uses a dedicated 32px icon column, a 12px gap and a shrinkable wrapping text column. Address/PIN content is unchanged.

All active contact, quotation, client and product enquiries use the shared EnquiryForm and submitEnquiry implementation with business.formEndpoint. The email fallback is sales@ashmitienterprise.com. The original info address remains a secondary general contact, as previously requested. The current endpoint is https://formspree.io/f/xovgwkeq unless overridden by NEXT_PUBLIC_FORMSPREE_ENDPOINT. Its recipient is controlled in Formspree and has NOT been verified or changed in the account. Set the Email workflow target to the verified sales@ashmitienterprise.com address; an HTML recipient field cannot perform this configuration. Mock tests do not prove inbox delivery.

---

# Final presentation corrections — 2 December 2026

Restored timeline slide sizing: a global flex-child minimum-width rule had overridden slide widths. Slides now explicitly occupy one viewport width without shrinking; the original 2.5-second timer and 700ms transition remain. Scoped the minimum-width reset to form grids.

Footer contact details now use fixed-size icons and a wider company column at large widths, with two-column navigation at intermediate widths and wrapping emails. Original About image assets were compared byte-for-byte and are unchanged. Restored the original About hero video autoplay/muted/loop behavior and removed the replacement team-photo poster. The original ZIP references a poster-fallback.jpg that it does not contain, so that broken reference was not restored.

Visual browser verification remains unavailable. No deployment or real enquiry submission performed.

---

# Current approved-update verification — 2 December 2026

ESLint, TypeScript, production build, mocked enquiry acknowledgement tests, callback boundary tests, and the production route verifier passed. The route verifier covers all 18 sitemap pages and the four legacy redirects. Callback checks cover 16 slots, final 17:30–18:00 slot, elapsed times, Sunday exclusion, date horizon and IST midnight.

Visual viewport checks and actual Formspree inbox delivery remain unverified. No live enquiry or deployment was performed. Historical security checks below were not rerun for this source-only update.

---

# Security update verification — 2 December 2026

The archived September dependency audit is historical. Rechecking that lockfile on 2 December reproduced 14 findings: 7 moderate, 5 high and 2 critical.

Updated Next.js and eslint-config-next to 16.4.6, React and React DOM to 19.1.10, and Tailwind CSS / @tailwindcss/postcss to 4.3.5. Applied compatible transitive dependency fixes. Updating Tailwind removed the vulnerable tar dependency from this project. No forced audit fix or dependency override was used.

Current results on Node.js 24.22.3 and npm 11.19.1:

| Check | Result |
| --- | --- |
| npm audit, all dependency types | 0 known vulnerabilities |
| Clean npm ci from the updated lockfile | Passed |
| ESLint and TypeScript | Passed |
| Production build | Passed |
| Enquiry tests | Passed with mocked responses |
| Four legacy service redirects | 308; exact destinations; queries preserved; trailing slashes resolve |
| Sitemap / SEO / navigation | All 18 pages passed existing verifier |
| Unknown routes | Expected 404 responses |

Machine-readable before/after audit evidence is in `security-audit/`. Zero audit findings is a point-in-time result, not a guarantee against future disclosures.

Application source, routes, redirects, business data and environment settings are unchanged. Build tests used https://seo-preview.invalid only as a test origin. No environment secrets, installed dependencies or compiled build are packaged. Browser visual testing and actual enquiry delivery were not performed.

## Previous verification (historical)

## Verification results — 10 September 2026

The final source was tested on Node.js 24.19.0 with Next.js 16.3.4 and React 19.1.9.

| Check | Result |
| --- | --- |
| Production compilation and TypeScript | Passed |
| ESLint | Passed, no reported errors or warnings |
| Legacy service redirects | All four returned 308 to the correct descriptive URL |
| Query parameters | Retained on all four redirects |
| Trailing-slash legacy URLs | Resolved to the correct page without a loop |
| Destination pages | All returned 200 directly |
| Sitemap | 18 unique preferred URLs; legacy service URLs excluded |
| Page metadata | All 18 pages had a unique title, description and matching canonical URL |
| Initial HTML | One main heading on each page; homepage heading readable without waiting for JavaScript |
| Structured data | All tested JSON-LD blocks parsed successfully |
| Internal links and anchors | Passed across the 18 pages, including footer/support links |
| Unknown pages | `/does-not-exist`, `/services/service5`, `/blog/999` and `/blog/__proto__` returned 404 |
| Public crawl instructions | `robots.txt` allowed crawling and referenced the sitemap |
| Enquiry logic | Mocked acknowledgement, validation rejection, server error, invalid response, unconfirmed response and network failure tests passed |
| Dependency audit | `npm audit fix` completed with zero reported vulnerabilities |

The production build used `https://seo-preview.invalid` as an isolated test origin, with `SITE_NOINDEX=false`. No `.env.local`, dependency directory or compiled build is included in the ZIP. You must configure your real domain and rebuild before publication. No test domain is the application's production fallback.

The verifier normalizes the equivalent homepage origin with and without its final `/` when comparing URLs. Normal old service URLs redirect in one hop; trailing-slash cleanup may add Next.js's standard normalization hop.

No real Formspree requests were sent. Acknowledgement handling was tested using mocked HTTP responses, not inbox access. Enquiry account ownership and actual receipt remain owner checks. No browser interaction/visual test, live PageSpeed measurement, Google indexing review or Google Business Profile change was performed.

See `SETUP-AND-CHANGES.md` for owner checks and repeatable commands.
