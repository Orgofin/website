# Frontend Infrastructure Catalog

> **Purpose:** What shared frontend code exists, where it lives, and when to use it.
> **Applies to:** anyone (human or Claude) building UI in this repository.

---

## Responsibilities

Owns the inventory. The rules behind it live in [`.claude/context/`](../../.claude/context/): tokens in [`design-system.md`](../../.claude/context/design-system.md), structure in [`frontend.md`](../../.claude/context/frontend.md).

## The record system: `components/record/`

| Piece            | Use                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------ |
| `ThreadField`    | A page section the thread runs through. Use it instead of `<section>` on marketing pages               |
| `Knot`           | Put inside anything the thread should tie to. `bare` ties without drawing a dot                        |
| `Sheet`, `Boxed` | A business paper drawn from data: letter, form, payslip, ledger, brain. Set `level` to fit the outline |
| `route.ts`       | Pure routing: knots and boxes in, path out. Unit-tested                                                |
| `samples.ts`     | The sample company's papers for each event. Its sums are unit-tested                                   |

`ThreadField` props: `enter` and `exit` (margin or knot), `cut` (loose ends), `drawKey` (draw on change instead of on scroll), `routeKey` (measure again), `holdAt` (stop at a knot).

## Sections: `components/sections/`

Shared by more than one page: `PageHero` (with or without an exhibit), `AskWhy`, `StageTable`, `CrmNext`, `SuiteDrawer`, `RuledList`, `CTABand` (the one red field). Page-specific ones sit in `home/`, `hr-payroll/`, `investors/`, `contact/`, `legal/`. `exhibits/` holds the single paper that opens an inner page.

## Content: `lib/content/products.ts`

HR stages and the eight suites, with their status. Any page that states a product fact reads it here.

## UI: `components/ui/`

`Button` (primary, secondary, link; `asChild` for links), `Heading` (level and size are separate), `Text`, `Caption`, `Label`, `Input`, `Textarea`, `Spinner`, `Image`, `StatusMark`.

## Molecules: `components/molecules/`

`SectionHeading`, `StatCallout`, `FormField`.

## Layout: `components/layout/`

`Navbar`, `Footer`, `Logo`, `PageShell`, `Container` (carries the thread's margin), `Section` (plain band for legal and data-room pages), `Grid`, `Stack`, `MobileBlockScreen`.

## Hooks

`useConsent()` and `useMounted()`.

## SEO

`siteConfig` and `absoluteUrl()` in `lib/seo/site.ts`, `createMetadata()` per page, JSON-LD builders rendered by `StructuredData`, plus `sitemap.ts`, `robots.ts` and `manifest.ts`. The share image is `public/og/default.png`.

## App states

`error.tsx` and `global-error.tsx` use `ErrorState`; `not-found.tsx` stands alone. **There is no `loading.tsx`, on purpose:** every page is static, so all it did was wrap content in a boundary that hid the page from visitors without JavaScript.

---

## Design Decisions

- **Semantic utilities only.** Primitive colours aren't exposed as Tailwind utilities, so a component can't reach past the semantic layer.
- **Fields and themes are both token values.** Components don't branch on either. See [`design-system.md`](../../.claude/context/design-system.md) §2.

## Current Status

Implemented. `Grid`, `Stack`, `Image` and `Textarea` have no consumer today.

## Future Improvements

- Remove the four unused primitives if nothing needs them by the next feature.

## TODO

None.

## References

- [ADR-0002](../adr/0002-one-record-redesign.md)

## Related Documents

- [`frontend.md`](../../.claude/context/frontend.md)
- [`platform-overview.md`](./platform-overview.md)

---

**Last Updated:** 2026-12-29 (rewritten for ADR-0002)
**Owner:** Orgofin Engineering (TODO: assign a DRI)
