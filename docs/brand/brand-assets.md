# Orgofin Brand Assets: the Kolam

> **Purpose:** The Orgofin logo, what it means, where its files are, how to rebuild them, and how to use it.
> **Applies to:** engineers touching branding, icons or metadata, and anyone making decks, print or social images.

---

## Responsibilities

Owns the logo, the icons and their usage rules. Does not own colours, type or the thread ([`design-system.md`](../../.claude/context/design-system.md)), when things may move ([`animations.md`](../../.claude/context/animations.md)), or voice ([`branding.md`](../../.claude/context/branding.md)).

## The logo

A **kolam**: the pattern drawn at the door each morning in South India. Five dots, and one unbroken line that loops around every one of them.

- **The dots** are the parts of a company.
- **The line** is the one record that holds them together. It is the same idea as the thread that runs through the website.
- **The name** is set beside it in lower case, in outlines taken from Gabarito SemiBold (SIL OFL 1.1). In sentences the company is still written "Orgofin".

**It moves once.** In the header the line draws itself around the dots when a visit starts, and again when the pointer reaches it. The dots and the name are there from the first moment. Everywhere else it is still.

## Files

| Asset              | Path                                                                               | Notes                                                                                  |
| ------------------ | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Mark, vector       | [`kolam/mark.svg`](./kolam/mark.svg)                                               | For designers, print and decks                                                         |
| Mark and name      | [`kolam/lockup.svg`](./kolam/lockup.svg)                                           | As above                                                                               |
| Artwork in code    | [`logo-art.ts`](../../src/components/layout/logo-art.ts)                           | The source the site and every icon are drawn from                                      |
| `Logo` component   | [`Logo.tsx`](../../src/components/layout/Logo.tsx)                                 | Inline, under 4 KB, coloured by tokens so it suits a theme                             |
| Browser tab        | `src/app/icon.png`, `src/app/favicon.ico`                                          | White on a blue tile, so it reads on light and dark tabs                               |
| Phone home screens | `src/app/apple-icon.png`, `public/brand/icon-192.png`, `public/brand/icon-512.png` | Square, with room for the phone's own crop                                             |
| Search engines     | `public/brand/logo.png`                                                            | schema.org `Organization.logo`                                                         |
| Share images       | `public/og/*.png`                                                                  | 1200×630; default from this script, one per page from `scripts/build-share-images.mjs` |

The files in `src/app/` are Next.js conventions: moving or renaming them removes the icon without an error.

**To rebuild the images:** `node scripts/build-brand-icons.mjs`. It reads the artwork from `logo-art.ts` and the colours from `globals.css`. A unit test fails if the two vector files drift from the artwork.

## Usage rules

- **Colours:** ink line with blue dots on white; near-white line with blue dots on ink; all white on blue or red. No other combinations.
- **Smallest size:** 32px with its dots. Below that, use the line alone in a heavier weight, as the favicon does.
- **Clear space:** at least one loop's width on every side.
- **Never** break the line, turn the mark, change the number of dots, or add effects. A turned kolam becomes the ⌘ key.
- **Never** colour the first "o" of the name or join it to the "f"; it then reads as another company's logo.

## Design Decisions

| Decision                                                    | Date       | By      |
| ----------------------------------------------------------- | ---------- | ------- |
| Kolam, chosen from six directions, replaces the brain mark  | 2026-12-31 | Founder |
| The logo moves                                              | 2026-12-31 | Founder |
| Tab icon and site logo are the same mark                    | 2026-12-31 | Eng     |
| Name drawn as outlines, so it does not cost a font download | 2026-12-31 | Eng     |

**Earlier logos.** The brain and circuit mark (July to December 2026) was retired because it felt neither professional nor meaningful to the founders. Its 122 delivered files stay unmodified in [`logo/`](./logo/) and [`fav icons/`](<./fav icons/>). Before it came "Eclipse" and the in-house explorations listed under References.

## Current Status

In use across the site since 2026-12-31.

## Future Improvements

- A designer's pass on the final curves and the spacing of the name before anything is printed.

## TODO

- [ ] **Founder:** have the kolam and the name searched against registered trademarks before spending on print or signage.
- [ ] **Founder:** show it to a few people who draw kolams, to confirm it reads as one.

## References

- [`logo-delivery-spec.md`](./logo-delivery-spec.md): what to ask an external designer for
- [`logo-explorations.md`](./logo-explorations.md), [`logo-concepts.md`](./logo-concepts.md), [`logo-round-3.md`](./logo-round-3.md): superseded

## Related Documents

- [ADR-0002](../adr/0002-one-record-redesign.md): the thread and the four colours

---

**Last Updated:** 2026-12-31
**Owner:** Orgofin Founders (identity), Engineering (files)
