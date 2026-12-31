# ADR-0003: Dark Theme, With Paper Left as Paper

> **Purpose:** Records why the site gained a dark theme one day after ADR-0002 ruled it out, and the rule that keeps it cheap to maintain.
> **Applies to:** anyone adding a colour, a surface or a new kind of exhibit.

**Status:** Accepted
**Date:** 2026-12-30

## Context

[ADR-0002](./0002-one-record-redesign.md) removed dark mode because the design is about paper, and a dark version "would need every exhibit designed twice". The founders asked for an experiment, saw it on a preview, and chose to adopt it.

The experiment showed that the objection did not hold. If the desk goes dark and the papers stay paper, no exhibit is designed twice.

## Decision

- **The page goes dark; a `sheet` stays paper,** dimmed slightly so it does not glare. Ledger red is the same in both themes.
- **Light is the default for everyone.** The site does not follow the operating system. Dark is a choice made with the toggle, remembered in that browser (`localStorage`, `orgofin-theme`).
- **Themes are token values only.** `:root[data-theme="dark"]` in `globals.css` re-points the semantic tokens. Components do not branch on the theme; the logo and the toggle's own icon are the exceptions.
- A small inline script sets the theme before the first paint, so a dark visit never flashes white.

This supersedes only the "One theme" line of ADR-0002. Everything else there stands.

## Alternatives Considered

- **Dark papers too.** Rejected: the papers stop reading as documents, and every exhibit needs a second design.
- **Following the operating system.** Rejected for now: light is the version the brand is built around, and most first visits should see it. Easy to change later.
- **Staying with one theme.** The previous decision; reversed by the founders after seeing the result.

## Consequences

- **Easier:** reading at night, and visitors who prefer dark interfaces are no longer turned away.
- **Harder:** a new colour token needs a value in both themes. axe checks every page in both, which adds to the time CI takes.
- One more item is kept in the visitor's browser. It is disclosed in `/privacy` and in the [data inventory](../legal/data-processing-inventory.md).

---

**Last Updated:** 2026-12-30
**Owner:** Orgofin Founders / Engineering
