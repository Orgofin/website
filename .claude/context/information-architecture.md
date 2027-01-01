# Information Architecture

> **Purpose:** The canonical route/page inventory for the Orgofin website — every URL, its sections, its nav placement, its CTA, and how pages link to each other.
> **Applies to:** anyone (human or Claude) adding, renaming, or removing a route. If a route isn't listed here, it isn't part of the plan — update this document in the same change that adds the route.

Builds on [`docs/product/prd.md`](../../docs/product/prd.md) and [`docs/product/website-strategy.md`](../../docs/product/website-strategy.md). This is IA/planning only — no code.

---

## Responsibilities

Owns: the full route list, per-page section breakdown, header/footer nav structure, per-persona user journeys, internal linking rules, and SEO hierarchy (sitemap priority, canonical rules). Does not own visual styling (`design-system.md`) or page copy (`docs/product/copy.md`) — this is the map; copy and styling fill it in.

---

## 1. Sitemap

| Route                  | Page                                  | Status                                |
| ---------------------- | ------------------------------------- | ------------------------------------- |
| `/`                    | Home                                  | Live                                  |
| `/hr-payroll`          | HR & Payroll, then the planned CRM    | Live (new 2026-12-29)                 |
| `/payroll-calculator`  | PF, ESI and gratuity calculator       | `dev` only, hidden elsewhere (see §6) |
| `/company-brain`       | Company Brain, and what agents may do | Live, absorbed `/platform`            |
| `/security`            | Security                              | Live                                  |
| `/vision`              | Vision, with all eight products       | Live, absorbed `/products`            |
| `/about`               | About, with `#careers`                | Live, absorbed `/careers`             |
| `/contact`             | Contact                               | Live                                  |
| `/investors`           | Investor overview                     | Live                                  |
| `/investors/data-room` | Data room                             | Live, gated, `noindex`                |
| `/waitlist/thank-you`  | Confirmation                          | Live, `noindex`                       |
| `/privacy`, `/terms`   | Legal                                 | Live                                  |
| `/team`                | Founders                              | Blocked on founder input              |
| `/partners`, `/blog`   | Partner channel, compliance writing   | Planned                               |

**Redirects (308, in `next.config.ts`):** `/platform` → `/company-brain`, `/products` → `/hr-payroll`, `/careers` → `/about#careers`. Permanent: never reuse those paths for something else. `e2e/smoke.spec.ts` tests them.

## 2. Navigation (Header)

```
[Logo]        HR & Payroll    Company Brain    Security    About    [Get early access]
```

Four links and one button, no dropdowns. The mobile menu adds Vision and Contact. A page earns a header link when a buyer needs it to decide; investors and candidates have the footer.

## 3. Pages & Sections

| Page                   | Sections                                                                                                                                                                                                                            |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home**               | Tell it once (choose an event, five papers change) → the same person typed six times → Asha's Monday (stops until the reader approves) → ask why → HR and payroll first → CRM next → the drawer → what is true today → early access |
| **HR & Payroll**       | A payslip that explains itself → seven stages → the compliance nobody wants to get wrong → CRM next → early access                                                                                                                  |
| **Payroll calculator** | One salary in; PF, ESI and gratuity out, a reason under each figure → the rules it uses → what it leaves out → early access                                                                                                         |
| **Company Brain**      | A handover note → ask why → what it is designed to remember → what agents may do, and where they stop → early access                                                                                                                |
| **Security**           | A redacted record → true of this website today → designed into the product → links to privacy and contact → early access                                                                                                            |
| **Vision**             | The order of work → the whole drawer → early access                                                                                                                                                                                 |
| **About**              | Four tools → why → why India first → hiring → early access                                                                                                                                                                          |
| **Contact**            | Six routed `mailto:` channels, no form (see Design Decisions)                                                                                                                                                                       |
| **Investors**          | Why now → market → competitors → moats → roadmap → investor access. No company projections                                                                                                                                          |

HR leads and CRM follows on every page that lists products (founder decision, 2026-12-29). The wider set of products is always the ending, never the opening.

## 4. Footer

Three columns: Product, Company, Legal. It links every indexable page, so nothing is an orphan. The data room is reached from `/investors`. **Population rule:** a link appears when its page exists, so the footer never links a 404.

## 5. User Journeys

| Persona               | Path                                                           |
| --------------------- | -------------------------------------------------------------- |
| Founder or CEO        | Home → early access                                            |
| HR or finance head    | Home or a sent link → `/hr-payroll` → `/security` → `/contact` |
| Investor              | Home → footer → `/investors` → `/investors/data-room`          |
| Engineer or candidate | Home → `/company-brain` → `/about#careers`                     |
| Press                 | `/about` → `/vision` → `/contact`                              |

## 6. Internal Linking

- `/hr-payroll` and the footer link to `/payroll-calculator`. It stays out of the header: it is a door in from search, not a step in deciding. It shows on `dev` only, until the accountant's check (founder input A11): on `uat` and `main` the page returns 404 and both links and the sitemap entry are gone. The switch is `src/lib/site/payroll-calculator.ts`.
- Home links to `/company-brain`, `/hr-payroll` and `/vision` from the section that introduces each.
- Every page except legal, contact and the data room ends on `CTABand`. The header button goes to `/#waitlist`.
- `e2e/smoke.spec.ts` follows every internal link and anchor.

## 7. SEO Hierarchy

- One H1 per page, matching primary intent.
- Flat URLs; exceptions are `/blog/[slug]`, `/investors/data-room`, and future product pages (`/crm`) once a second product is in development.
- **Canonical homes:** product scope on `/hr-payroll`, shared memory and agents on `/company-brain`, compliance and data on `/security`, order of work and the full product list on `/vision`. Home shows each one briefly and links to it.
- Sitemap priority lives in `src/app/sitemap.ts`.
- Structured data: `Organization` (Home), `Article` (Blog), `BreadcrumbList` (Blog), `JobPosting` (`/about#careers`, once real roles exist).
- Blog is the primary long-tail SEO growth engine (PF/TDS/GST calculators) — category taxonomy needs to exist from the first post, not be retrofitted later.

## 8. Future Scalability

- **`/crm`** gets its own page when CRM moves from planned to in development, and joins the header then.
- **Developers / Docs** (`/docs`) — reserved nav slot for when the Agent Marketplace opens to third parties (H3 horizon, 36–60mo per the roadmap). Not needed at launch.
- **Marketplace** (`/marketplace`) — aligns with the H3/H4 roadmap horizons.
- **Locale routing** (`/uk`, `/us`) — plan the routing convention now; Phase 3 GTM (Months 18–36) explicitly targets UK/US.
- **Customer stories/case studies** — reserve the slot; no content until post-launch customers exist.
- **Press Kit** — split out of the Investor Data Room once PR volume justifies it.
- **Partners** may split into CA/CS Partners vs. Technology/Integration Partners as the channel matures.
- **Status page** — relevant once the Enterprise motion (H3+) requires uptime transparency.

---

## Design Decisions

**Fewer pages, 2026-12-29 ([ADR-0002](../../docs/adr/0002-one-record-redesign.md)).** `/platform` and `/products` described the same unreleased software twice, and `/careers` was a page announcing no jobs. Each is now a section where a reader would look for it.

**`/contact` routes rather than collects (2026-07-25).** The copy deck §13 specified a five-field form ending in "Request a Demo". Neither shipped, and both departures are deliberate:

- **No form.** It would have been a third PII collection point — a table, a migration, an API route, rate limiting, plus `/privacy` and inventory updates — and it would have sat broken in production until someone applied that migration. Six cards with pre-filled `mailto:` subjects do the routing a form's "enquiry type" dropdown would have done, work on deploy, and add nothing to what we store. Revisit when inbound volume makes a plain inbox unmanageable; the copy deck's field list is still there when it does.
- **No demo request.** Nothing is publicly available (founder statement 2026-07-22 — the fact that removed "available now" from the site). The page offers a conversation, which is deliverable.
- **The `/partners` card is the only one with no page to link.** It takes the email route rather than linking a 404 — the never-link-a-404 rule (§4) is what lets an unbuilt page still receive enquiries.

## Current Status

Everything marked Live in §1 is built. No visible link is a placeholder.

## Future Improvements

- `/team` as soon as founder names, roles and photos arrive. It is the largest trust gap on the site.

## TODO

- [ ] **Founders:** names, roles and photos, for `/team` and `/about`.
- [ ] **Founders:** which HR modules work today ([`hrms.md`](../knowledge/hrms.md) open question). Until then every stage is "in development".
- [x] ~~Should investor projections move behind the data room?~~ **Yes, 2026-12-30.** They are listed there and sent by a founder, because the room itself opens for any email address.
- [ ] Confirm the gating mechanism for `/investors/data-room` (`docs/product/prd.md` §22.6).

## References

- [`docs/product/prd.md`](../../docs/product/prd.md)
- [`docs/product/website-strategy.md`](../../docs/product/website-strategy.md)
- [`docs/product/copy.md`](../../docs/product/copy.md)

## Related Documents

- [`frontend.md`](./frontend.md)
- [`seo.md`](./seo.md)

---

**Last Updated:** 2026-12-29 (rewritten for ADR-0002: fewer pages, flat navigation)
**Owner:** Orgofin Product/Engineering (TODO: assign a DRI)
