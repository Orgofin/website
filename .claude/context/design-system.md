# Design System

> **Purpose:** The visual vocabulary of the site: type, colour, spacing, papers, the thread, layering, breakpoints. Every component is built from it.
> **Applies to:** anyone (human or Claude) writing UI code. No component may introduce a raw colour, size or duration that isn't a token.

**Source of truth for values:** [`src/app/globals.css`](../../src/app/globals.css). This document explains them and repeats a value only where the reasoning needs it.
**Why this system exists:** [ADR-0002](../../docs/adr/0002-one-record-redesign.md).

---

## Responsibilities

Owns the rules for type, colour, spacing, papers, status marks, the thread, layering, contrast and breakpoints. Does not own component structure ([`frontend.md`](./frontend.md)), voice ([`branding.md`](./branding.md)) or when something should move ([`animations.md`](./animations.md)).

## 1. Typography

| Role              | Typeface                              | Notes                                                                  |
| ----------------- | ------------------------------------- | ---------------------------------------------------------------------- |
| Every word        | **Anek Latin** (variable, with width) | From an Indian type foundry, drawn as one family across Indian scripts |
| Figures in papers | **Geist Mono**                        | Amounts, dates and form fields only. Never prose, never labels         |
| The ₹ sign        | **Orgofin Rupee**                     | One glyph cut from Anek; see below                                     |

**Width is the brand's loudness control.** `width-poster` (76%) for display sizes, `width-heading` (86%) for headings, normal width for reading. `Heading` applies the right one for its size, so components rarely set it by hand. Three weights: 400, 500, 600.

**Headlines are sentences, set large, flush left.** No eyebrow labels, no centred headings, no gradient text.

**The rupee sign is its own font.** Google files ₹ under `latin-ext`, so one character cost each first visit about 100 KB and 0.4 s of mobile LCP. [`scripts/build-rupee-font.mjs`](../../scripts/build-rupee-font.mjs) cuts it out into three 1 KB files. If the typeface changes, re-run it. If the site ever needs another `latin-ext` character, expect the large file to come back.

**`cn()` must know every custom `--text-*` token.** tailwind-merge treats unknown `text-*` utilities as colours and drops one of a pair. Adding a size to `globals.css` means adding it to [`src/lib/utils.ts`](../../src/lib/utils.ts) in the same PR.

## 2. Colour

Four colours, one job each.

| Colour          | Value     | Job                                                                 |
| --------------- | --------- | ------------------------------------------------------------------- |
| **White**       | `#ffffff` | Paper. The page                                                     |
| **Ink**         | `#191615` | Text, buttons, and the Company Brain                                |
| **Ledger red**  | `#a3201f` | The book Indian accounts are kept in. One full-width field per page |
| **Thread blue** | `#037ab8` | The thread, and whatever it changed. Links use a darker step        |

- **Red is never an error and never a button.** Errors are burnt orange (`--danger`), always with text.
- **Red appears once per page,** where the page asks for something (`CTABand`). The only other red is the margin rule on a ledger sheet.
- **Blue means "this is connected".** Don't use it to decorate.
- No gradients, glass, glow or blur.

### Fields

There are three fields: the page, `field-ink` and `field-red`. A field utility re-points the semantic tokens for everything inside it, so a button, link or input is written once and is correct on all three. Never write a per-field colour override in a component; if something looks wrong on a field, fix the field's token.

`sheet` is white paper with a hairline and the one shadow in the system. Use it for documents, not as a general card.

### Dark theme

**The desk goes dark; the papers stay paper.** Light is the default, and dark is a choice the visitor makes ([ADR-0003](../../docs/adr/0003-dark-theme.md)).

- It is a set of token values in `globals.css` (`:root[data-theme="dark"]`), not a second set of styles. Don't write `dark:` in a component; the toggle's icon and the logo are the only exceptions.
- A new colour token needs a value in both themes, and in `.sheet` if papers use it.
- `field-ink` drops to near-black (`--ink-field`) so it still reads as its own field. Red does not change.
- Something that is a document must use `sheet`, or it will go dark with the page.

### Contrast

Body text at least 4.5:1, large text and control edges at least 3:1, on the surface it sits on. `--fg-subtle` is the tightest tier: check it on `--surface`, not only on white. A pair that computes to exactly 4.50 counts as failing, because it leaves no room for anything behind it. axe checks every route in both themes in CI.

## 3. Spacing and layout

Tailwind's 4px scale. Sections breathe at `py-20 md:py-32`. `Container` is a 1240px measure and carries the page margin the thread runs in.

- Compose on 12 columns and vary the split between neighbours. Two adjacent sections with the same layout is a defect.
- Use ruled lists (`RuledList`, `StageTable`) for lists of things. A row of identical cards is not a layout.
- Grids start as `grid-cols-1`, not a bare `grid`. An implicit column won't shrink below its content and overflows at 320px.

## 4. Corners and shadow

Paper is cut square. There is no radius scale, and `rounded-*` utilities don't exist. One shadow, `shadow-sheet`, on sheets only.

## 5. Status marks

`StatusMark` shows a product's real state: **solid line, in development; dashed line, planned.** Always with words. There is no "available" state, so the interface can't claim one; add it the day something ships, and not before. The same grammar applies to anything drawn: planned things have dashed outlines.

Sample data is always labelled as a sample.

## 6. The thread

One blue line that joins records inside a section and runs down the page margin between sections. It is the brand's one graphic device.

- `ThreadField` is a section the thread passes through. `Knot` marks where it ties on. `data-thread-box` marks the box around a knot, so the line routes around it.
- Positions are measured from real layout and routed by a pure, unit-tested function ([`route.ts`](../../src/components/record/route.ts)). Never hand-draw a thread.
- **It never crosses text.** `e2e/thread.spec.ts` checks this on every page at five widths.
- **It means something each time:** cut where records are retyped, stopped where a person has to approve.
- **It is part of the logo, and on the homepage it starts there.** A line leaves one neuron of the mark and ties on as the dot of the i. On the homepage it carries on through the i to the header's edge, where the page picks it up; that last part draws back once the page scrolls ([`LogoWord.tsx`](../../src/components/layout/LogoWord.tsx)). The delivered artwork is never edited. Don't colour the o or join it to the f: it reads as another company's logo. `e2e/logo-thread.spec.ts` checks that the halves meet.
- It is decorative to assistive technology. The content must read complete without it.
- Sections are measured as they come within a screen of view. Measuring all of them on load cost about 100 ms of blocking time.

## 7. Layering

Every fixed or portalled layer names a rung. No component picks a number.

| Token           | Value | Consumer                           |
| --------------- | ----- | ---------------------------------- |
| `--z-header`    | 30    | `Navbar`                           |
| `--z-banner`    | 50    | `ConsentBanner`                    |
| `--z-overlay`   | 60    | Dialog scrim                       |
| `--z-modal`     | 70    | Mobile menu                        |
| `--z-blocker`   | 90    | `MobileBlockScreen`, below 320px   |
| `--z-skip-link` | 100   | Skip link; must outrank everything |

Every rung has a real consumer; don't add speculative ones. **Chrome is opaque.** In August 2026 a translucent header shipped that page text read straight through. `e2e/chrome.spec.ts` guards against it.

## 8. Focus and targets

- 3px focus outline in `--ring`, offset 3px. Never removed without an equal replacement.
- Targets at least 44×44px.
- State is never colour alone.
- Heading levels follow the document, not the size. Use type tokens for size.

## 9. Breakpoints

| Token     | From   | Treatment                                            |
| --------- | ------ | ---------------------------------------------------- |
| (blocked) | <320px | Lockout message                                      |
| `mobile`  | 320px  | The supported floor (WCAG 1.4.10 reflow), one column |
| `tablet`  | 768px  | Papers scatter; two columns where useful             |
| `laptop`  | 1024px | Full 12-column composition                           |
| `desktop` | 1366px | Baseline design target                               |
| `wide`    | 1920px | Fields run full width; the measure stays 1240px      |

Tailwind's default `sm…2xl` are also available.

## 10. Icons

Lucide, 1.5px stroke, only where a control needs one (menu, close, spinner). Icons don't illustrate features.

---

## Design Decisions

Recorded in [ADR-0002](../../docs/adr/0002-one-record-redesign.md). The two most likely to be questioned: there is no dark mode, and there is no radius or elevation scale. Both are deliberate.

## Current Status

Implemented on every route. The Cobalt Prime system it replaces is in git history before 2026-12-29.

## Future Improvements

- Subset Anek Latin itself (105 KB) to the weights and widths used. Needs a font tool that is not in the project.

## TODO

- [ ] Replace sample papers with real product screens as they become available (founder input).

## References

- [ADR-0002](../../docs/adr/0002-one-record-redesign.md)
- [`docs/brand/brand-assets.md`](../../docs/brand/brand-assets.md): the delivered logo and its rules

## Related Documents

- [`branding.md`](./branding.md), [`animations.md`](./animations.md), [`accessibility.md`](./accessibility.md), [`frontend.md`](./frontend.md)

---

**Last Updated:** 2026-12-30 (dark theme, ADR-0003)
**Owner:** Orgofin Design/Engineering (TODO: assign a DRI)
