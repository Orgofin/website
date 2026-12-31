# Orgofin Website Copy Deck

**Source:** [`orgofin-idea.pdf`](./orgofin-idea.pdf) (business vision) + [`prd.md`](./prd.md) + [`website-strategy.md`](./website-strategy.md) + [`../../.claude/context/information-architecture.md`](../../.claude/context/information-architecture.md)
**Purpose:** every headline, sub-headline, section copy, CTA, microcopy, footer line, and SEO description needed to build the site — organized page by page, matching the sitemap.

**Placeholders:** anywhere real founder/company specifics aren't in the source PDF (founder names, bios, legal entity name, support email, physical address), this doc uses `[bracketed placeholders]` rather than inventing facts. Fill those from the founders directly — don't ship invented names.

---

## 0. How to read this deck

Voice rules live in [`branding.md`](../../.claude/context/branding.md). Product facts and statuses live in [`products.ts`](../../src/lib/content/products.ts).

**Sections 1 to 5 were rewritten on 2026-12-29 ([ADR-0002](../adr/0002-one-record-redesign.md)).** The headlines and leads below are **written by engineering from documented facts, not by the founders**, and are open to change. Longer body copy lives with each page and isn't repeated here. The earlier copy is in git history before that date.

> ⚠️ **Availability (founder statement, 2026-07-22).** Orgofin has no publicly available product. HR and payroll are in active development. Everything else, CRM included, is planned. No copy may say or imply otherwise.

**Samples:** Asha Rao, R. Menon and Neem Street Foods are invented for the example papers, and every page that shows them says "sample". Their sums are unit-tested so the examples are at least correct.

---

## 1. Home (`/`)

**SEO title:** Orgofin: tell your company once

| Section       | Headline                                     | Lead                                                                                                                                                                |
| ------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero          | Tell your company once.                      | Orgofin is building connected software for Indian companies, starting with HR and payroll, then CRM. Change one thing, and every record that depends on it follows. |
| The problem   | Today, you tell it six times.                | Same person, typed again for every system. One spells her name wrong. One reads 01/03 as the third of January, so her first payslip is wrong too.                   |
| One morning   | Asha joins on Monday.                        | Here is the morning we are designing for. The typing does itself. The decision about money waits for a person, and this time that is you.                           |
| Company Brain | Ask why, and it can tell you.                | The Company Brain is the shared memory under every record: who changed what, when, and why. It answers with its sources, so you can check it.                       |
| HR first      | We are starting with payday.                 | It is the one job every company does every month and nobody is allowed to get wrong.                                                                                |
| CRM next      | Then the people who pay you.                 | Our CRM comes next. It is planned around WhatsApp, because that is where Indian business already talks.                                                             |
| The rest      | Then the rest of the company.                | One drawer, eight folders. Only the first is being built.                                                                                                           |
| Status        | What is true today.                          | Two lists: true, and not yet.                                                                                                                                       |
| Early access  | Be one of the first companies we build with. | Tell us where to write. We will be in touch when there is something real to try, and we will want to know what you think of it.                                     |

## 2. Company Brain (`/company-brain`)

**Headline:** When people leave, the reasons shouldn’t.
**Sections:** Ask why, and it can tell you · What it is designed to remember · Agents do the typing. People say yes.

The payroll approval threshold (₹10 lakh) and the agent list come from [`ai-agents.md`](../../.claude/knowledge/ai-agents.md).

## 3. HR & Payroll (`/hr-payroll`)

**Headline:** A payslip that can explain itself.
**Sections:** Seven stages, one record · The parts nobody wants to get wrong · Then the people who pay you

The seven stages come from [`hrms.md`](../../.claude/knowledge/hrms.md). They are presented as scope, because module-level status is unconfirmed.

## 3a. Payroll Calculator (`/payroll-calculator`)

**Headline:** One salary. PF, ESI and gratuity.
**Lead:** Type it once. Every answer says which rule it came from, so you can check our working.
**Closing:** Now imagine nobody had to type it.

The rules and their evidence are in [`payroll-rules.md`](./payroll-rules.md).

---

## 4. Security (`/security`)

**Headline:** Ask us hard questions about payroll data.
**Sections:** True of this website, today · Designed into the product

Everything in the first list must be checkable in this repository. Everything in the second is a commitment and says so. **No certification is claimed**, because none exists.

## 5. Vision (`/vision`)

**Headline:** Every company deserves a good memory.
**Sections:** In this order · The whole drawer

---

## 6. Investors (`/investors`)

**SEO title:** Investors: the case for one company record
**Meta description:** Why now, how big the market is, who else is in it, and the order we plan to build in. Orgofin is pre-launch.

**Hero headline:** We're not pitching a feature. We're pitching a category.
**Hero sub-headline:** Company Brain plus Agent-as-a-Service — a $500B+ addressable market moving from fragmented tools to unified intelligence.

**Section — Why Now**
**Headline:** The timing isn't a slide. It's the whole argument.
**Body:** AI has crossed the threshold for reliable multi-step business automation. India's GST, DPDP, and e-invoicing mandates are forcing 60M+ SMEs to replace legacy tools. Foundation models made context-aware agents affordable for the first time. No India-born company has attempted this since Zoho.

**Section — Market**
**Headline:** $500B+ today. Nearly $1T by 2030.
**Body:** Our serviceable market across India, UK, and US SMB/mid-market — HRMS, Finance, and Collaboration — is roughly $1.73B over the next three years.

> ✅ **Resolved 2026-07-14 (founder decision):** the headline figures above ($500B+ → ~$1T, SAM ~$1.73B, ARR targets) are approved for publication — [`prd.md`](./prd.md) §3.3 marks them consistent across both source tables. The **per-category TAM breakdown remains unpublished** until the two conflicting tables ([`prd.md`](./prd.md) §19.1) are reconciled — do not add a category table to `/investors` before then.

**Section — Why We Win**
**Headline:** Every competitor connects tools. We started with the brain.
**Body (condensed teardown):** Zoho — dozens of apps, with agents added on top. Salesforce — 10x the cost, CRM-only AI. SAP/Oracle — ₹50L+ implementations, SMB-hostile. _(Rippling removed 2026-12-29: it offers hiring and statutory compliance in India.)_

**Section — The Six Moats**
**Headline:** Why this gets harder to copy, not easier, over time.
**Body:**

1. Organisational memory that compounds with every customer.
2. Data network effects across thousands of Indian SMBs.
3. India compliance depth competitors won't easily replicate.
4. Lock-in earned through value, not contracts.
5. Agents that learn from every task they execute.
6. India's 350,000 Chartered Accountants as a potential distribution channel.

**Section — Roadmap**
**Headline:** The path from HRMS wedge to Enterprise OS.
**Body (horizons):** H1 HRMS Wedge (0–12mo) → H2 Full-Stack SMB OS (12–36mo) → H3 AGaaS Platform (36–60mo) → H4 Company Brain as Platform (5–8yr) → H5 Enterprise OS (8–12yr)

**Section — Investor access** _(2026-12-30, replaces Unit Economics)_
**Headline:** Our numbers come with a conversation.
**Body:** Revenue targets and unit economics are projections for a product still being built, so we don’t publish them. Ask for access and a founder will take you through them.
**CTA:** Request investor access

> **Founder decision, 2026-12-30: company projections are not published.** This supersedes the 2026-07-14 approval for ARR targets and unit economics. Market-size figures stay. The projections remain in [`prd.md`](./prd.md) §3. **Before they are sent to anyone, reconcile the payback period:** the stated 18/12/8 months contradict the CAC, contract value and margin, which imply about 5/3/2.

---

## 7. Investor Data Room (`/investors/data-room`)

**SEO title:** Investor Data Room | Orgofin _(ships `noindex, nofollow` — gated content)_

> **Revised 2026-07-15 with the resolved E11.1.4 gating decision** (email-gated, instant unlock — see PRD §22.6 and the backlog). Two changes from the original draft: the sub-headline no longer promises a **financial model** (content discipline: diligence-grade material is shared 1:1 from a founder-controlled room, never from the website), and the success message reflects that documents unlock immediately rather than after founder approval. The founder-follow-up commitment is retained.

**Headline:** Everything you need to evaluate Orgofin.
**Sub-headline:** Our deck is here. The one-pager is on its way, and financial projections come from a founder, in person. _(Change when the one-pager is uploaded.)_
**Form helper text:** Enter your email and firm name — a founder will follow up personally.
**Form fields:** Full name · Work email · Firm / Fund · Check size _(optional)_
**Button:** Request Access
**Success message:** Request received — the room is open below. A founder will follow up within 48 hours.
**With the email check on** (off today):

- After submitting: Check your inbox. We sent a link to {address}. It works once, for 30 minutes. / Nothing there? Look in your spam folder, or go back and try again.
- Arriving from the link: Your link is ready. **Button:** Open the data room
- Email subject: Your link to the Orgofin data room

**On-request documents** (projections): A founder will send this to you.
**Pending-documents note** _(shown while founder-supplied files are still being prepared)_: The first documents are being finalized by the founding team. Your request is registered — a founder will follow up within 48 hours.
**Link-expiry note** _(shown when downloads are live)_: Download links are valid for 15 minutes. Re-submit the form any time for fresh links.

---

## 8. Team (`/team`) _(new page, per PRD §18.1)_

**SEO title:** Team — The People Building Orgofin
**Meta description:** Meet the founders and team behind Orgofin — building the Company Brain and Agent-as-a-Service platform for enterprise.

**Headline:** Built by people who've lived the problem.

> ⚠️ **Placeholder — no founder names, titles, or bios exist in the source PDF or PRD.** This is the one page in the whole deck that cannot be ghostwritten responsibly. Structure below; content pending from the founders directly.

**Per-founder template:**
**[Founder Name]** — _[Title]_
[One or two lines: relevant background, why this problem, prior company/experience.]

**Section — We're hiring**
**Headline:** If this page is short, it's because we're early — not because we're small in ambition.
**CTA:** See open roles →

---

## 9. Partners (`/partners`) _(new page, per PRD §18.4 / Strategy §5)_

**SEO title:** Partner With Orgofin — For CA, CS, and HR Consulting Firms
**Meta description:** Join Orgofin's partner network. India has 350,000 Chartered Accountants — become part of how Orgofin reaches SMEs who need compliance-first enterprise software.

**Hero headline:** Your clients already trust you with their compliance. Let's make that easier.
**Hero sub-headline:** Orgofin partners with CA firms, company secretaries, and HR consultants to bring unified HR, payroll, and compliance software to the SMEs you already serve.

**Section — Why partner**
**Body:** Every GST filing, every PF/ESI reconciliation, every compliance deadline you manage manually for clients — Orgofin automates. Recommend it, and your clients get a better system. You get an ongoing revenue share.

**Section — How it works**
**Body:**

1. Apply and get onboarded.
2. Introduce Orgofin to clients who are ready.
3. Earn a 30% referral commission on every subscription, for as long as they stay.

**CTA:** Apply to Become a Partner
**Form fields:** Name · Firm · Number of clients · Email
**Button:** Submit Application

---

## 10. About (`/about`)

**Headline:** We kept hearing the same story.
**Sections:** So people became the connection · India first, because it is the hard one · We are not hiring yet (`#careers`)

Founder names, roles and photos are pending founder input. The page says nothing about them until they arrive.

---

## 11. Careers

Merged into §10 on 2026-12-29. `/careers` redirects to `/about#careers`.

---

## 12. Blog (`/blog`)

**SEO title:** Orgofin Blog — Compliance, HR, and the Future of Enterprise Software
**Meta description:** Guides on PF, ESI, TDS, and GST compliance for Indian businesses, plus our thinking on Company Brain, AI agents, and the future of enterprise software.

**Headline:** Compliance shouldn't require a consultant every time.
**Sub-headline:** Practical guides for founders and HR teams — plus what we're building and why.
**Category chips:** Compliance Guides · Product & Engineering · Vision · Company News
**Sample post headline (illustrative only):** "PF, ESI, and TDS: A Founder's Plain-English Guide to India Payroll Compliance"
**End-of-post CTA (every post):** Tired of doing this by hand? Join the Orgofin waitlist.

---

## 13. Contact / Request a Demo (`/contact`)

**SEO title:** Contact Orgofin — Request a Demo
**Meta description:** Talk to the Orgofin team. Request a demo, ask a question, or explore partnership opportunities.

**Headline:** Let's talk about your business, not our features.
**Sub-headline:** Tell us what's broken in your current stack. We'll tell you honestly whether Company Brain fixes it — or if it's not the right time yet.
**Form fields:** Name · Work email · Company · Company size · What's your biggest pain right now? _(textarea)_
**Button:** Request a Demo
**Success message:** Thanks — we read every one of these ourselves. Expect a reply within 1–2 business days.
**Secondary line:** Looking to partner instead? Visit our Partners page →

> **Shipped 2026-07-25, and it deviates from the three lines above — deliberately.** Read `.claude/context/information-architecture.md` → Design Decisions for the full reasoning; in brief:
>
> - **No form.** A third PII collection point (table, migration, API route, rate limiting, `/privacy` + inventory updates) that would have sat broken in production until the migration was applied. Six cards with pre-filled `mailto:` subjects route enquiries the same way and store nothing new. The field list above stands as the spec for when volume justifies building it.
> - **No "Request a Demo."** There is nothing to demo — no product is publicly available (founder statement 2026-07-22, §3's own accuracy note). The page offers a conversation instead.
> - **No "Visit our Partners page."** `/partners` is unbuilt, and the CA/CS commission structure is a founder fact we don't have. Partnership enquiries route by email rather than link a 404.
>
> **What did ship verbatim:** the headline, and the response promise inside the success message ("we read every one of these ourselves… a reply within 1–2 business days"), which now sits on the page itself rather than behind a submit. It is a promise the founders have to keep — it matches the first-week commitment in `docs/launch/launch-playbook.md`.

---

## 14. Privacy Policy & Terms

**Privacy intro line (above the legal text):** We ask you to trust us with sensitive company data. Here's exactly what we do — and don't do — with it.
**Terms intro line (above the legal text):** Plain language first, legal language second. If anything here is unclear, ask us — that's what our contact address is for.

> **Synced 2026-07-30.** This line read "…that's what [support email] is for" until today, a placeholder left over from before the address was decided. The shipped page ([`terms/page.tsx`](<../../src/app/(marketing)/terms/page.tsx>) `intro`) says "our contact address", deliberately: the address itself is rendered from `lib/site/contact.ts`, so naming it a second time in prose would create the drift this deck is supposed to prevent. The address is `contact@orgofin.com` (founder-supplied 2026-07-24) — quoted here only as the record of the decision, never as a second source.

> **Both pages shipped 2026-07-24 and this deck does not hold their text.** The full text lives with the pages — [`privacy/page.tsx`](<../../src/app/(marketing)/privacy/page.tsx>) and [`terms/page.tsx`](<../../src/app/(marketing)/terms/page.tsx>) — as structured section data, with shared facts in [`lib/legal/constants.ts`](../../src/lib/legal/constants.ts). A second copy here would be a legal document that can silently disagree with the published one (CLAUDE.md non-negotiable #4). The two intro lines above are the deck's whole contribution, and the pages render them verbatim.
>
> ⚠️ **The pages are drafted by engineering and pending counsel review** — status, decisions taken and open inputs at [`docs/legal/README.md`](../legal/README.md).
>
> The factual basis (every field collected, where it is stored, which processors hold it, retention and consent gaps) is maintained at [`docs/legal/data-processing-inventory.md`](../legal/data-processing-inventory.md). Note its §1.1 finding: §18's waitlist field list below is **not** what the live form collects — the form takes an email address only.

---

## 15. Waiting List Thank-You (`/waitlist/thank-you`)

**Headline:** Got it. You only had to tell us once.
**Body:** You’re on the list. We will write when there is something real to try.
**Question (added 2026-12-31):** One question: what goes wrong on payday? Pick the closest and add a line or two. It opens an email to us, and it helps decide what we build first.
**Answers:** Someone joined or left mid-month / The PF or ESI numbers don’t match / Attendance and leave arrive late / Everyone asks what a deduction is / Something else

Each answer opens a pre-filled email, so nothing new is stored by the website. It keeps the promise made on `/hr-payroll`.

---

## 16. Small-Screen Block (<320px)

_(Kept verbatim from the founder's original handwritten PRD — already on-brand, no changes needed. Threshold lowered from <390px to <320px on 2026-07-16 per the founder's responsive-floor decision, PRD §7.)_

> "Orgofin is best experienced on a larger screen. We're building an immersive experience to showcase the future of enterprise software. Please switch to a tablet or desktop."

---

## 17. 404 Page

**Headline:** We have no record of that page.
**Body:** It may have moved, or the address has a typo. Someone probably retyped it.
**CTA:** Back to home

---

## 18. Global Microcopy

- **Nav CTA button:** Get early access
- **Waitlist form field:** Work email. Nothing else is asked.
- **Waitlist submit button:** Get early access
- **Waitlist success message:** You're on the list. Welcome to the early group.
- **Waitlist generic error message:** We couldn't add you to the waitlist. Please try again. _(and, when the backend is unreachable: "The waitlist isn't available right now. Please try again later.")_
  > **Corrected 2026-07-30.** This read "Something went wrong on our end — try again, or email us directly at [support email]" — text that was never built. The shipped strings are in [`lib/api/waitlist.ts`](../../src/lib/api/waitlist.ts) and distinguish two cases the single drafted line could not: the insert failed, versus the waitlist is not configured at all. The email invitation was dropped rather than filled in, because an error message is exactly where a mistyped address does the most damage and `/contact` already carries the real one.
- **Newsletter (footer) helper text:** Founder updates, not spam. Unsubscribe anytime.
- **Newsletter field/button:** Email → Subscribe
- **Cookie consent banner:** May we use analytics cookies to see which pages people read?
- **Cookie consent buttons:** Accept · Only Essential — link: Read our Privacy Policy _(Both buttons are deliberately the same size and weight — declining is never made harder than accepting.)_

---

## 19. Footer Text

**Under the logo:** Connected software for Indian companies, starting with HR and payroll. In development.
**Columns:** Product · Company · Legal
**Bottom bar:** © [Year] Orgofin. All rights reserved. · India → UK → USA
