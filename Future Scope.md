# Diyan Exports: Future Scope

Nov 29, 2026 · @Sushil Patel

## Where it stands

The site covers catalogue browsing and enquiry capture; the biggest gaps are lead alerts, content management and discoverability. This is based on the code at commit `7e5a8eb`.

| Area | Today | Gap |
| --- | --- | --- |
| Catalogue | Categories and products served from PostgreSQL | No admin screens to edit them; product pages show no images |
| Enquiries | Validated form, admin list, CSV and XLSX export | No email alert, status or follow-up tracking |
| Admin access | One account from environment variables | No roles or login attempt limit seen |
| Search visibility | One site-wide public title and description | No sitemap, robots file or per-product metadata seen |
| Testing | Backend integration tests | No CI workflow or frontend tests seen |

## Do first: security and reliability

These protect customer data and stop enquiries from being missed. Effort: S is days, M is one to two weeks, L is longer; all are rough estimates for one developer.

| Item | What to do | Effort |
| --- | --- | --- |
| Credentials | Rotate any shared or committed database and admin passwords | S |
| Enquiry alerts | Send an email from `EmailService`, which only logs today | S |
| Spam protection | Add a CAPTCHA and per-IP rate limit, enforced in the backend | S |
| Login protection | Limit failed admin login attempts | S |
| Stored login | Replace Basic credentials in browser session storage with expiring sessions or tokens | M |
| Database access | Keep the Data API off or enable row level security on all tables | S |
| Backups | Schedule database backups and test a restore | S |
| Cold starts | Move to an always-on Render plan to avoid sleep delays | S |
| Monitoring | Add uptime checks and error alerts | S |

## Next: business features

An admin panel for content and basic lead tracking would give the most day-to-day value.

| Feature | Benefit | Effort |
| --- | --- | --- |
| Admin content management | Edit products, categories, certifications and company details without SQL | L |
| Product images | Show photos on category and product pages, with uploads to cloud storage | M |
| Enquiry pipeline | Status, notes, assignee and follow-up date for each lead | M |
| Auto-reply | Confirm receipt to the buyer by email | S |
| Structured enquiry | Capture product, quantity, destination port and packing needs | M |
| WhatsApp contact | Let buyers start a chat from a product page | S |
| Downloadable spec sheets | PDF specifications and certificates for each product | M |
| Search and filters | Find products by name, botanical name or category | M |

## Later: growth ideas

Start with search visibility, then add the rest only when buyer demand supports it.

- **Search visibility:** custom domain, per-product titles, sitemap, robots file and structured data.
- **Analytics:** track which products and countries produce enquiries.
- **Multiple languages:** choose them from the target export markets.
- **Content marketing:** harvest calendar, buying guides and market updates.
- **Quotation workflow:** turn an enquiry into a priced quote with validity and trade terms.
- **Buyer portal:** sample requests, order status and export documents.
- **CRM integration:** sync leads to the sales tool the team uses.
- **Enquiry assistant:** answer specification questions from approved product data.

## Engineering improvements

Automated checks should come before the larger features.

- [ ] Add a CI workflow that runs backend tests, frontend lint and the build on each pull request.
- [ ] Add frontend and end-to-end tests for the enquiry and admin flows.
- [ ] Fetch footer, contact, quality and certification data on the server, so the browser needs no backend URL.
- [ ] Paginate and search the admin enquiry list in the backend.
- [ ] Deny unlisted backend routes by default.
- [ ] Build footer product links from the category data instead of a fixed list.
- [ ] Document the Supabase, Render and Vercel setup in the README and `.env.example`.
- [ ] Audit dependencies, including the `xlsx` package, and update them regularly.
- [ ] Set up a separate staging environment and database.

## Suggested roadmap

Work in three phases, moving on only when each gate is met.

&#91;embedded content: roadmap · 3 phases, 2 gates\]
