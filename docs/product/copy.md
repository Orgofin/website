# Orgofin Website Copy Deck

**Source:** [`orgofin-idea.pdf`](./orgofin-idea.pdf) (business vision) + [`prd.md`](./prd.md) + [`website-strategy.md`](./website-strategy.md) + [`../../.claude/context/information-architecture.md`](../../.claude/context/information-architecture.md)
**Purpose:** every headline, sub-headline, section copy, CTA, microcopy, footer line, and SEO description needed to build the site — organized page by page, matching the sitemap.

**Placeholders:** anywhere real founder/company specifics aren't in the source PDF (founder names, bios, legal entity name, support email, physical address), this doc uses `[bracketed placeholders]` rather than inventing facts. Fill those from the founders directly — don't ship invented names.

---

## 0. Voice & Tone (quick reference)

Flagged as missing in [`prd.md`](./prd.md) §20.4 — a short working version so copy across pages doesn't drift:

- **Confident, not hype-y.** State facts plainly ("A 200-person company spends ₹1.5Cr/year on fragmented software") rather than adjectives ("incredible," "revolutionary").
- **Short sentences. Then room to breathe.** Cinematic pacing — one idea per line, not paragraphs of persuasion.
- **India-proud, globally ambitious.** Compliance depth is stated as an advantage, never apologized for or buried.
- **Plain English before jargon.** "Company Brain" and "AGaaS" always get a one-sentence plain-language translation before or alongside the term — see Company Brain hero copy below.
- **Show, don't sell.** Prefer the CEO Intelligence Agent vignette style (concrete, specific, almost boring in its detail) over adjectives about "the future of work."

---

## 1. Home (`/`)

### Chapter 1 — The World Today

**Headline:** Your company runs on twenty tools that have never met each other.
**Sub-headline:** Payroll doesn't talk to accounting. Support doesn't talk to sales. And no one — not even your AI copilot — sees the whole picture.
**Microcopy (scroll prompt):** Scroll to see the cost.

### Chapter 2 — The Hidden Cost

**Headline:** Fragmentation isn't an inconvenience. It's a line item.
**Sub-headline:** By our estimate, a 200-person company spends $48,400–$202,000 a year on tools that don't talk to each other. _(corrected 2026-12-29: the range is the sum of the six rows below)_
**Section copy (cost breakdown, condensed for visual treatment):**

- HR & Payroll — $8,000–$24,000/yr
- Finance — $2,400–$12,000/yr
- Sales & CRM — $12,000–$60,000/yr
- Customer Support — $6,000–$30,000/yr
- Collaboration — $12,000–$36,000/yr
- IT & Security — $8,000–$40,000/yr
  **Kicker line:** Zero unified context. Every time.

### Chapter 3 — There Must Be A Better Way

**Headline:** What if your company had one brain instead of twenty tools?
**Sub-headline:** _(transition beat — kept to a single line, no body copy)_

### Chapter 4 — Introducing Company Brain

**Headline:** Meet the Company Brain.
**Sub-headline:** One living map of your company — every employee, every invoice, every customer, every decision — connected, not siloed.
**Section copy:** Not a dashboard. Not a data warehouse. A real-time graph that updates the moment anything happens in your business — so every question has an answer, instantly.

### Chapter 5 — Visualize the Company Brain

**Headline:** Everything connected. Nothing lost.
**Sub-headline:** "Employee A approved Invoice B for Project C, billed to Customer D." One line most software can't draw. Company Brain is being designed to draw it automatically.
**Microcopy (interactive graph):** Click a node to see how it connects.

### Chapter 6 — AI Agents

**Headline:** Digital employees, not chatbots.
**Sub-headline:** Orgofin’s agents aren’t released yet. They're being built to work without waiting to be asked.
**Section copy (the vignette):**
This is the morning we're building toward. Before you open your laptop, a CEO Intelligence Agent would have —

- Flagged that payroll in Hyderabad rose 11%, traced to three hires approved last Tuesday
- Noticed a key customer has gone quiet for six weeks, and drafted an outreach email
- Spotted 23 days of inventory left on a critical SKU, and raised a draft purchase order
- Prepared Thursday's board deck — from real numbers, not a template
- Reminded an employee about overdue compliance training, before it became a problem

That's the goal: not automation, but a company that runs on intelligence.

**Orchestration diagram** _(added 2026-07-16; microcopy synthesized for the `AgentOrchestrationDiagram` (E9.3.4) — no diagram copy existed in the source PDF; agent names verbatim and functions near-verbatim from `.claude/knowledge/ai-agents.md` (source PDF §4.3), including the ₹10L human-in-the-loop example)_

- **Lead-in:** No agent works alone.
- **Flow:** A business request → **Orchestrator Agent** (Breaks the request into sub-tasks, delegates them, and synthesises the results.) → _delegates to_ → HR Operations Agent · Finance Agent · Sales Agent · Support Agent, each with its one-line function from the `ai-agents.md` named-agent table. The CEO Intelligence Agent is deliberately not a node — it is the vignette above (PRD §22 Ch.6 grounding).
- **Caption:** Results come back as one synthesised output — with human approval checkpoints for high-stakes actions, like payroll runs above ₹10L.

### Chapter 7 — Enterprise OS

**Headline:** Stop paying for twenty apps. Start running on one brain.
**Sub-headline:** Old way: Tally + Zoho + Keka + Slack + Jira, none of them speaking the same language. New way: Orgofin.
**Closing line:** Enterprise software was built tool by tool. Orgofin is being built brain first, with the products following from it.

### Chapter 7.5 — Why We Win _(new chapter, per Strategy §5.1)_

**Headline:** Everyone else connects tools. We started with the brain.
**Sub-headline:** Zoho, Salesforce and SAP began with products and connected them later. Orgofin is being designed the other way round.
**Callout copy:** The fundamental difference: every competitor builds products, then tries to connect them. Orgofin builds the brain first — the products emerge from it.

### Chapter 8 — Roadmap

**Headline:** We start where the pain is worst.
**Sub-headline:** Orgofin HRMS first — hire to retire, India compliance built in, not bolted on. Then Finance. Then CRM. Then everything else.
**Module chips (sequence):** HRMS → Books → CRM → Desk → Workspace → Analytics → Company Brain API → Agent Marketplace → Enterprise OS

### Chapter 8.5 — Why Now _(new chapter, per Strategy §5.2)_

**Headline:** This is the moment fragmented software runs out of road.
**Section copy:**

- AI can finally run multi-step business work, not just answer questions.
- India's GST, DPDP, and e-invoicing mandates are forcing 60 million SMEs to modernize.

- No India-born company has tried to build the full stack since Zoho.
  **Closing line:** The fragmented SaaS era is ending. We intend to be what replaces it.

### Chapter 9 — Vision

**Headline:** The Operating System for Every Company.
**Sub-headline:** Windows became the OS for the PC. iOS became the OS for mobile. Orgofin is becoming the OS for the company itself.
**Closing line:** We are not building another SaaS tool. We are building the last platform a company will ever need.
**Link-out microcopy:** Read the full vision →

### Chapter 10 — Waiting List

**Headline:** Be early to the Company Brain.
**Sub-headline:** Join founders and operators who are done paying for fragmentation.
**CTA button:** Join the Waitlist
**Form helper text:** No spam. Just early access, beta invitations, and founder updates.
**Success message:** You're on the list. We'll be in touch before anyone else hears about this.

---

## 2.0 Platform Overview (`/platform`) _(new page, 2026-07-20 — the Platform nav cluster's hub)_

**SEO title:** Platform Overview — One Brain, Infinite Agents, Every Function | Orgofin
**Meta description:** How Orgofin fits together: Company Brain as the unified data layer, autonomous AI agents on top of it, and 40+ modules across eight suites — with India-first compliance underneath.

**Hero headline:** One brain. Infinite agents. Every function. _(synthesized — "one brain, infinite agents" is the framing from `CLAUDE.md`'s mission line; "every function" from the one-line vision in [`company.md`](./company.md))_
**Hero sub-headline:** Company Brain holds everything your company knows. Agents act on it. Forty-plus modules across eight suites are how you use it. Here's how the pieces fit together. _(synthesized; the "40+ modules across 8 functional suites" figure is verbatim from [`company.md`](./company.md)'s Company Snapshot)_

The four body sections deliberately carry **no new copy** — each is the overview cut of a section that already exists in this deck, so the deep-dive pages stay canonical when they ship (IA §7):

| Section (eyebrow)          | Source                                                                                                                                                           |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layer one — the foundation | §2 hero sub-headline, "What it knows", "Real-time, not batch"                                                                                                    |
| Layer two — the workforce  | §1 Ch.6 headline/sub-headline + orchestration lead-in, plus the named-agent roster from [`.claude/knowledge/ai-agents.md`](../../.claude/knowledge/ai-agents.md) |
| Layer three — the surface  | §3 hero + a one-line summary, deep-linking to `/products` (teaser — the eight-suite grid lives canonically on `/products`, not here)                             |
| Underneath all of it       | §4 hero + a one-line summary, deep-linking to `/security` (teaser — the three pillars live canonically on `/security`, not here)                                 |

**Deliberately omitted:** §2's "Ask a real question" / Decision Intelligence deep-dives, and §1 Ch.6's CEO vignette (Home stays canonical for it — repeating it splits the ranking signal). §4's "Read our Privacy Policy" CTA **is now rendered** on `/security` (2026-07-24); its sibling "Talk to our team" stays omitted until `/contact` exists.

**CTA:** Join the Waitlist

---

## 2. Company Brain (`/company-brain`) _(**built 2026-07-21**)_

**SEO title:** Company Brain — The Unified Intelligence Layer for Your Business | Orgofin
**Meta description:** Company Brain is Orgofin's real-time knowledge graph connecting every employee, customer, invoice, and decision in your business — the foundation for AI agents that actually understand your company.

**Hero headline:** One brain. Every part of your business.
**Hero sub-headline:** Company Brain is a living, real-time map of your organization — not a dashboard you check, but a system that already knows.

**Section — What it knows**
**Headline:** It knows your business the way your best employee would — if they never forgot anything.
**Body:** Every employee — role, skills, performance, compliance status. Every customer — lifecycle, invoices, tickets, contracts. Every transaction — mapped to cost centers and GST categories automatically. Every document — searchable by meaning, not just keywords. Every workflow — who approved what, when, and why. Every decision — with the reasoning behind it, not just the outcome.

**Section — Real-time, not batch**
**Headline:** A data warehouse tells you what happened last night.
**Body:** Company Brain updates the instant anything happens — a hire, an invoice, a support ticket — so every answer is current, not stale.

**Section — Context Engine**
**Headline:** Ask a real question. Get a real answer.
**Body:** "Why did our Bangalore payroll cost increase 12% last month?" No spreadsheets. No exports. The Context Engine pulls the exact subgraph, recent events, and history it needs — and answers it.

**Section — Decision Intelligence**
**Headline:** It gets smarter the longer you use it.
**Body:** Company Brain learns your approval thresholds, your reporting preferences, your seasonal patterns. The longer you stay, the more it understands.

**CTA:** See how agents use the Brain → _(links to Home Ch.6 / `/agents`)_ · Join the Waitlist

---

## 3. Products (`/products`) _(**built 2026-07-20** · **availability corrected 2026-07-22**)_

> ⚠️ **Correction — 2026-07-22 (founder statement, supersedes the earlier "Available Now" badges).** Orgofin has **no publicly available products**. The first product, **HRMS, is in active development**; every other suite is roadmap/vision. The prior badges below asserted availability that does not exist — a business-fact violation ([`CLAUDE.md`](../../CLAUDE.md) non-negotiable #1) — so the page and this deck now badge **HRMS as _In development_** and **all other suites as _On the roadmap_**. This reverses the "Available Now" outcome of the [`prd.md`](./prd.md) §19.4 MVP-vs-roadmap resolution (annotated there); the resolution's _structure_ (status declared at suite level only) stands, but the _values_ were wrong. The hero was also reframed away from "Every function your company needs / 40+ modules," which read as an availability claim.

**Built with:** hero (pre-launch statement) + the one product in active development shown in depth (HRMS hire-to-retire lifecycle) + the eight suite one-liners below as the future ecosystem (suite-level _In development_/_On the roadmap_ badges). The HRMS lifecycle's seven phases are **not** from this deck — they are the documented module table in [`../../.claude/knowledge/hrms.md`](../../.claude/knowledge/hrms.md). Only HRMS gets a per-module breakdown (it's the one suite with a documented module list); the other seven stay at suite level. **Availability is asserted only at the suite level** — the HRMS lifecycle is framed as designed scope, not per-module live status, because `hrms.md` flags module-level MVP status as unconfirmed pending founder input. The §3 "Request a Demo" CTA is **deferred** until `/contact` exists; the page closes on the shared waitlist CTA.

**SEO title:** Products — Building the Company Brain, Starting with India-First HRMS | Orgofin
**Meta description:** Orgofin is pre-launch. Our first product, an India-first HRMS, is in active development — the wedge for a single Company Brain that later expands into Finance, CRM, and more. Here's what we're building and what's on the roadmap.

**Hero headline:** We're not shipping forty products. We're building one brain.
**Hero sub-headline:** Orgofin is pre-launch. Our first product — an India-first HRMS — is in active development. Everything beyond it is the roadmap that same Company Brain unlocks, not a shelf of things you can buy today.

**Suite one-liners** (badge HRMS **In development**; every other suite **On the roadmap** — per the 2026-07-22 correction above, replacing the earlier Available/Roadmap split):

- **HR & People — Orgofin HRMS** _(In development)_: Hire to retire, fully automated — India compliance from day one.
- **Finance & Operations — Orgofin Books** _(On the roadmap)_: GST-native accounting that never needs a manual reconciliation again.
- **Sales & Revenue — Orgofin CRM** _(On the roadmap)_: WhatsApp-native CRM that already knows the customer's billing history.
- **Support & CX — Orgofin CX** _(On the roadmap)_: Support that sees the invoice, the contract, and the ticket — together.
- **Collaboration — Orgofin Workspace** _(On the roadmap)_: Mail and chat that already understand your business, not just your inbox.
- **IT & Security — Orgofin IT Ops** _(On the roadmap)_: Identity, device, and access management with India data residency.
- **Data, AI & Automation — Orgofin Intelligence** _(On the roadmap)_: Analytics and automation that read the same brain as everything else.
- **Compliance & Admin — Orgofin Governance** _(On the roadmap)_: GST e-invoicing, audit trails, and DPDP-ready consent management.

**CTA:** Join the Waitlist · Request a Demo

---

## 4. Security & Compliance (`/security`) _(new page, per Strategy §5; **built 2026-07-20**)_

**Built with:** hero + the three trust pillars below (verbatim), plus a "compliance surface" section whose items are **not** from this deck — they are documented business facts from [`company.md`](./company.md) moat #3 (GST e-invoicing via IRP API, PF/ESI challans, TDS/Form 16 & 24Q, Aadhaar e-KYC, DPDP consent), corroborated by [`../../.claude/knowledge/hrms.md`](../../.claude/knowledge/hrms.md). **No security certifications (SOC 2, ISO 27001) are claimed** — none exist in the source material. The §4 CTAs below ("Read our Privacy Policy", "Talk to our team") are **deferred** until `/privacy` and `/contact` exist; the page closes on the shared waitlist CTA instead.

**SEO title:** Security & Compliance — Data Residency, DPDP, and GDPR-Ready | Orgofin
**Meta description:** How Orgofin is being designed for India-first compliance: the DPDP Act, GST e-invoicing, and data residency in India, UK, and US. Pre-launch, and clear about what is planned.

**Hero headline:** Compliance isn't a feature we sell. It's how we operate.
**Hero sub-headline:** Orgofin is pre-launch. This is how the product is being designed to handle your company’s data.

**Section — Data Residency**
**Headline:** Your data should stay where your business operates.
**Body:** We plan to host customer data in the region each customer operates in: India, UK, and US. We think "the cloud" isn't a good enough answer for a payroll system.

**Section — Regulatory approach**
**Headline:** Designed around DPDP, with GDPR and CCPA in view.
**Body:** India's Digital Personal Data Protection Act is a starting requirement for Company Brain's design, not something to retrofit after a legal review.

**Section — Access & audit**
**Headline:** Every access logged. Every action attributable. That's the standard we're building to.
**Body:** The product is designed to keep an audit trail for every approval, agent action, and document, because "who approved this and why" should never require a Slack search.

**CTA:** Read our Privacy Policy · Talk to our team about your compliance requirements →

---

## 5. Vision (`/vision`)

**SEO title:** Our Vision — The Operating System for Every Company | Orgofin
**Meta description:** Orgofin's long-term vision: just as Windows became the OS for the PC, Orgofin is becoming the Operating System for the company itself — one brain, infinite agents.

**Hero headline:** The Operating System for Every Company.
**Hero sub-headline:** Windows was the operating system for personal computers. iOS was the operating system for mobile. This is the operating system for companies.

**Body (narrative, not a table):**
We start with HR — the most complete, AI-native hire-to-retire platform built for India first.
Then we expand — Finance, CRM, Support, Collaboration — until Company Brain replaces the vendor stack entirely.
Then agents take over the busywork — a marketplace of thousands, built by us and by others.
Eventually, Company Brain becomes a platform other developers build on — the way iOS became a platform other apps ran on.
And eventually, Orgofin becomes what every mid-market company runs on, by default.

**Closing section — Our Enduring Promise**
**Headline:** We are not building another SaaS tool.
**Body:** We are building the last platform a company will ever need — a brain that grows smarter with every employee hired, every invoice raised, every customer served, every decision made. The fragmented SaaS era is ending. The Company Brain era is beginning.

**CTA:** Join the Waitlist · Read our Investor Overview →

---

## 6. Investors (`/investors`)

**SEO title:** Investors — Orgofin | Category-Defining Enterprise AI, India-First
**Meta description:** Orgofin is building the Company Brain and Agent-as-a-Service platform for a $500B+ market. See our thesis, market sizing, moats, and roadmap.

**Hero headline:** We're not pitching a feature. We're pitching a category.
**Hero sub-headline:** Company Brain plus Agent-as-a-Service — a $500B+ addressable market moving from fragmented tools to unified intelligence.

**Section — Why Now**
**Headline:** The timing isn't a slide. It's the whole argument.
**Body:** AI has crossed the threshold for reliable multi-step business automation. India's GST, DPDP, and e-invoicing mandates are forcing 60M+ SMEs to replace legacy tools. Foundation models made context-aware agents affordable for the first time. No India-born company has attempted this since Zoho.

**Section — Market**
**Headline:** $500B+ today. Nearly $1T by 2030.
**Body:** Our serviceable market across India, UK, and US SMB/mid-market — HRMS, Finance, and Collaboration — is roughly $1.73B over the next three years. We're targeting $2–5M ARR in Year 1, $20–40M by Year 3, $100–200M by Year 5.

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

**Section — Roadmap & Targets**
**Headline:** The path from HRMS wedge to Enterprise OS.
**Body (horizons):** H1 HRMS Wedge (0–12mo, $2–5M ARR) → H2 Full-Stack SMB OS (12–36mo, $20–40M ARR) → H3 AGaaS Platform (36–60mo, $100–200M ARR) → H4 Company Brain as Platform (5–8yr, $500M+ ARR) → H5 Enterprise OS (8–12yr, $1B+ ARR)

**Section — Unit Economics** _(added 2026-07-14; headline + sub-headline synthesized — no unit-economics copy existed in the source PDF; table figures verbatim from [`prd.md`](./prd.md) §3.4, founder-approved for publication)_
**Headline:** Unit economics built to compound.
**Sub-headline:** The projected trajectory from wedge to platform. Forward-looking targets, not audited results.
**Body:** the PRD §3.4 trajectory table (ACV, Gross margin, NRR, CAC, LTV, LTV:CAC × Year 1/3/5). **Payback period withheld 2026-12-29:** the published 18/12/8 months contradict the table's own CAC, ACV and margin, which imply about 5/3/2 months. Founders to reconcile.

**CTA:** Access the Investor Data Room →

---

## 7. Investor Data Room (`/investors/data-room`)

**SEO title:** Investor Data Room | Orgofin _(ships `noindex, nofollow` — gated content)_

> **Revised 2026-07-15 with the resolved E11.1.4 gating decision** (email-gated, instant unlock — see PRD §22.6 and the backlog). Two changes from the original draft: the sub-headline no longer promises a **financial model** (content discipline: diligence-grade material is shared 1:1 from a founder-controlled room, never from the website), and the success message reflects that documents unlock immediately rather than after founder approval. The founder-follow-up commitment is retained.

**Headline:** Everything you need to evaluate Orgofin.
**Sub-headline:** The deck and one-pager behind the numbers on this site — shared with investors, not published.
**Form helper text:** Enter your email and firm name — we'll follow up personally, not with an autoresponder.
**Form fields:** Full name · Work email · Firm / Fund · Check size _(optional)_
**Button:** Request Access
**Success message:** Request received — the room is open below. A founder will follow up within 48 hours.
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

**SEO title:** About Orgofin — Why We're Building the Company Brain
**Meta description:** Orgofin exists because enterprise software stopped serving companies and started fragmenting them. Here's why we're building something different.

**Headline:** We got tired of watching good companies drown in bad software.
**Body:** Every founder we talked to had the same story: Tally for accounting, Zoho for CRM, Keka for HR, Slack for everything else — and none of it connected. Decisions took days because data lived in five places. Good employees left, and took years of undocumented knowledge with them. We didn't think the answer was tool #46. We thought the answer was a different kind of company entirely — one built around a single brain, not a stack of apps.

**Section — Where we're starting**
**Body:** India first — because India's compliance requirements (GST, PF, ESI, DPDP) are exactly specific and exactly painful enough to prove this works before we take it anywhere else.

**CTA:** Read our Vision · Meet the Team · Join the Waitlist

---

## 11. Careers (`/careers`) _(**built 2026-07-22**)_

**Built with:** a premium "not currently hiring" state kept deliberately live for credibility and future growth (founder brief). Three sections — `CareersHero` (the single `<h1>` + a "Not currently hiring" status badge), `CareersManifesto` (three "why it'll be worth joining" pillars, grounded strictly in documented mission facts — no invented perks, headcount, funding, or team claims), and `CareersInvite` (an editorial "who we'll come looking for" statement). The page closes on the shared waitlist `CTABand`, **reframed** as the honest "stay connected" channel and source-tagged `careers-waitlist`. The copy-deck "Register your interest" form below is **deliberately not built as a separate capture**: a talent-network table/API would be inventing backend, and no dedicated careers inbox email exists yet (pending founder fact) — so interested people follow the build via the existing waitlist, segmented by source. Revisit if a first-class talent-network signup is wanted.

**SEO title:** Careers — We're Not Hiring Yet, But We're Building Something Worth Joining | Orgofin
**Meta description:** Orgofin isn't hiring right now — we're early, and building the Company Brain deliberately. When roles open, the first people through the door will shape the company. Follow the build and hear it here first.

**Headline (shipped):** We're not hiring today. We're building something worth joining.
**Sub-headline (shipped):** Every company you admire had a moment before the world was watching. Orgofin is in that moment now — and the people who join first won't inherit a company. They'll shape the one everyone reads about later.
**Body:** We're looking for engineers, designers, and operators who want to build real infrastructure — not another CRUD app with an AI feature bolted on.

_Original deck copy (retained for reference):_ **Headline:** We're not hiring yet. We will be soon. · **Success message:** You're on the list. We'll reach out when roles open.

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

**Headline:** You're in.
**Sub-headline:** You're now part of the first group who'll see Orgofin before anyone else does.
**Body:** Watch your inbox for founder updates, beta invitations, and early access details.
**Secondary CTAs:** Read our Vision · Share Orgofin with someone who's drowning in SaaS tools
**Share microcopy:** Know a founder buried in Tally and Excel? Send them here.

---

## 16. Small-Screen Block (<320px)

_(Kept verbatim from the founder's original handwritten PRD — already on-brand, no changes needed. Threshold lowered from <390px to <320px on 2026-07-16 per the founder's responsive-floor decision, PRD §7.)_

> "Orgofin is best experienced on a larger screen. We're building an immersive experience to showcase the future of enterprise software. Please switch to a tablet or desktop."

---

## 17. 404 Page

**Headline:** This page doesn't exist. Unlike your company's data, nothing is lost here — you're just in the wrong place.
**CTA:** Back to Home

---

## 18. Global Microcopy

- **Nav CTA button:** Join the Waitlist
- **Theme toggle (aria-label/tooltip):** "Switch to dark mode" / "Switch to light mode"
- **Waitlist form fields:** Name*, Email*, Company*, Role, Country, Company Size, Products Interested In _(multi-select: HRMS, Finance, CRM, Support, Collaboration, IT, Compliance)_, Notes _(optional)_
- **Waitlist submit button:** Join the Waitlist
- **Waitlist success message:** You're on the list. Welcome to the early group.
- **Waitlist generic error message:** We couldn't add you to the waitlist. Please try again. _(and, when the backend is unreachable: "The waitlist isn't available right now. Please try again later.")_
  > **Corrected 2026-07-30.** This read "Something went wrong on our end — try again, or email us directly at [support email]" — text that was never built. The shipped strings are in [`lib/api/waitlist.ts`](../../src/lib/api/waitlist.ts) and distinguish two cases the single drafted line could not: the insert failed, versus the waitlist is not configured at all. The email invitation was dropped rather than filled in, because an error message is exactly where a mistyped address does the most damage and `/contact` already carries the real one.
- **Newsletter (footer) helper text:** Founder updates, not spam. Unsubscribe anytime.
- **Newsletter field/button:** Email → Subscribe
- **Cookie consent banner headline:** We use cookies to understand how people experience Orgofin — nothing more. _(Shipped verbatim 2026-07-24 in `components/consent/ConsentBanner.tsx`.)_
- **Cookie consent buttons:** Accept · Only Essential — link: Read our Privacy Policy _(Shipped verbatim. Both buttons are deliberately the same size and weight — declining is never made harder than accepting.)_
- **Home hero scroll prompt:** Scroll to see why.
- **Generic loading state:** Connecting the dots…

---

## 19. Footer Text

**Tagline under logo:** The Operating System for Every Company.
**Column headers:** Platform · Company · Investors · Legal
**Column links:**

- Platform: Company Brain · AI Agents · Products · Security
- Company: About · Team · Careers · Blog · Contact
- Investors: Investors · Data Room · Partners
- Legal: Privacy Policy · Terms
  **Bottom bar:** © [Year] Orgofin. All rights reserved. · India → UK → USA · Privacy · Terms
