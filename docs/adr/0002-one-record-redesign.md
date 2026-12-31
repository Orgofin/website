# ADR-0002: "One Record" Redesign

> **Purpose:** Records why the website's identity, palette, navigation and story were replaced in December 2026, and what the replacement depends on.
> **Applies to:** anyone proposing a visual, structural or messaging change to the site.

**Status:** Accepted. "One theme" superseded by [ADR-0003](./0003-dark-theme.md).
**Date:** 2026-12-29

## Context

The site described the company in the abstract ("The Operating System for Every Company", "Company Brain", "AGaaS") and looked like its category: cobalt gradients, glass, glow, an animated node graph. A visitor could read the whole homepage without learning what the product does or that it was not yet available. It also carried nine claims the source documents did not support, corrected separately in PR #231.

Founder decisions, 2026-12-29:

1. Adopt direction A, "One record", including replacing the Cobalt Prime palette chosen in July.
2. HR and CRM lead the story; the wider ecosystem is the ending.
3. Drop the "Operating System" tagline.

## Decision

**One idea carries everything: tell your company something once, and every record that depends on it follows.** The site shows this with ordinary business papers (an offer letter, a PF form, a payslip, a ledger) joined by one continuous blue line, the thread.

- **Identity:** white, ink, ledger red, thread blue; Anek Latin set narrow for headlines; square corners. Tokens and rules in [`design-system.md`](../../.claude/context/design-system.md).
- **One theme.** Paper is white. Dark mode, its toggle and its pre-paint script are gone. Dark areas are fields within the page, not a second theme.
- **One motion.** The thread replaces reveal, stagger and parallax. `framer-motion` and `d3-force` are uninstalled.
- **Structure:** `/hr-payroll` is new. `/platform`, `/products` and `/careers` are merged into other pages and permanently redirect. Map in [`information-architecture.md`](../../.claude/context/information-architecture.md).
- **Truth rule in the interface:** every product mention carries a status, _in development_ (solid line) or _planned_ (dashed line). There is deliberately no "available" state. CRM leads as the second product and is marked planned everywhere.

## Alternatives Considered

- **Direction B, a cutaway building** with one department per floor. Rejected: charming, but it explains an org chart, not why shared records matter.
- **Refreshing Cobalt Prime.** Rejected: the palette was competent, and indistinguishable from the category.
- **Keeping dark mode.** Rejected: the design is about paper. A dark version would need every exhibit designed twice, for a site most people visit once.
- **Keeping Framer Motion for the thread.** Rejected: the thread needs measurement and one dash offset, both of which the platform already has.

## Consequences

- **Easier:** explaining the product in one sentence; adding a page (hero plus an exhibit); keeping contrast correct (three fields instead of two themes).
- **Harder:** the thread is routed from live layout, so any copy change can move it. `e2e/thread.spec.ts` checks at five widths that it never crosses text; that test must stay.
- **Accepted:** people who prefer dark interfaces get a light site.
- **Still limited by facts, not design:** there are no real product screens, founder names or customers to show. Every paper on the site is a labelled sample. Replace samples with real screens as soon as they exist.
- **The delivered logo is unchanged.** Its blue is close to the thread blue; that is why the thread is that colour, not the other way round. _Superseded 2026-12-31: the kolam replaced it ([brand assets](../brand/brand-assets.md))._

## References

- [`docs/product/copy.md`](../product/copy.md)
- [`.claude/context/animations.md`](../../.claude/context/animations.md)

---

**Last Updated:** 2026-12-29
**Owner:** Orgofin Founders / Engineering
