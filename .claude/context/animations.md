# Animation Philosophy

> **Purpose:** Why things move on this site, and when to say no.
> **Applies to:** anyone (human or Claude) adding any transition, reveal or animated visual.

---

## Responsibilities

Owns the judgement: should this move, and why. Token values live in [`globals.css`](../../src/app/globals.css); the thread's rules live in [`design-system.md`](./design-system.md) §6.

## The rule

**One thing moves: the line.** On the page it is the thread, which draws as you read and moves again when you change something. In the logo it is the kolam. Everything else holds still.

A new animation has to answer: what does the reader learn from the movement that they wouldn't learn from a still? "It adds polish" is not an answer.

## What that allows

- **The thread drawing** with the scroll, or end to end when a choice changes the papers.
- **The logo's line drawing** around its dots, once per visit in the header and again under the pointer. It shows what the mark means: one line, every dot. Nowhere else, and never on a loop.
- **A sheet unrolling** when its content has just been replaced by the reader's choice. It clips rather than translates, because the thread measures the sheet while it animates.
- **State feedback** on controls: colour or underline, at `--motion-fast`.

## What it rules out

- Fade or slide in on scroll. Content is visible when you reach it, always.
- Parallax, stagger, looping or ambient motion, counters, typing effects.
- An animation library. Framer Motion was removed in December 2026; CSS and one `element.animate()` cover everything above.

## Reduced motion

With `prefers-reduced-motion`, the thread and the logo are simply complete and sheets change instantly. Nothing is hidden or lost. This is handled once in `globals.css` and once in `ThreadField`.

## Without JavaScript

Every page reads complete. The thread isn't drawn, and nothing depends on it. `e2e/thread.spec.ts` checks the homepage with JavaScript off.

## Current Status

Implemented. See [ADR-0002](../../docs/adr/0002-one-record-redesign.md).

## Future Improvements

None planned.

## TODO

None.

## References

- [`design-system.md`](./design-system.md) §6
- [`accessibility.md`](./accessibility.md)

## Related Documents

- [`frontend.md`](./frontend.md)

---

**Last Updated:** 2026-12-29 (rewritten for ADR-0002)
**Owner:** Orgofin Design/Engineering (TODO: assign a DRI)
