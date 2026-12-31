# Testing Philosophy

> **Purpose:** What "tested" means in this repository — what gets tested, at what level, and what doesn't need a test.
> **Applies to:** anyone (human or Claude) writing code that should ship with tests.

---

## Responsibilities

Owns testing scope and philosophy. Does not own the CI pipeline that runs tests (`deployment.md`) or the accessibility-specific test requirements (`accessibility.md` — axe checks are part of this testing strategy but documented there since they're accessibility-owned).

## What Gets Tested

- **Unit tests:** pure functions in `lib/` (form validation schemas, analytics event formatting, SEO metadata builders) — anything with real logic and no rendering.
- **Component tests:** primitives and molecules in `components/ui/` and form components — rendering, prop variants, basic interaction (does the button call its handler, does the form show a validation error).
- **Route handlers:** only where the HTTP response itself is the contract — a status code something external depends on, or a field that must never appear in the body. The business logic belongs in `lib/api/*` and is unit-tested there; do not re-test it through the route. `/api/health/retention` is the reference case: an uptime monitor reads 200-vs-503 as up-vs-down, so that mapping is worth a test even though the verdict behind it already has one.
- **E2E tests (Playwright):** the critical user paths — waitlist signup, retired pages redirecting, every internal link and anchor resolving, the <320px lockout screen actually appearing. Not every page, the paths that matter per `docs/product/website-strategy.md`'s CTA hierarchy.
- **The thread (Playwright):** `e2e/thread.spec.ts` checks that the line never crosses text on any page at five widths, stays tied to the papers when they change, and stops at the approval. It is routed from live layout, so a copy edit can break it; this test is what makes the design safe to edit.
- **Browsers (Playwright):** the whole suite in Chromium; the header spec in Firefox; the header, overflow and thread specs at iPhone size in WebKit, Safari's engine. WebKit runs in CI only, because its Windows build does not start on every machine. Specs that run in it import `test` from `e2e/fixtures.ts`, which lets it load the site over plain http. It does not replace a look on a real iPhone.
- **Accessibility tests:** axe integrated into the Playwright E2E run — see `accessibility.md`.
- **Visual/Lighthouse:** performance, accessibility, SEO, best-practices scores gated in CI — see `deployment.md`.

## What Doesn't Need a Dedicated Test

- Static marketing copy/content sections with no logic (a `Section` component that just renders props) — covered adequately by the E2E path that renders the page, not a unit test asserting exact text.
- Animation timing. Test where the thread ends up, not how fast it gets there.
- Third-party integrations' internals (Supabase, GA4) — test that _our code_ calls them correctly (mocked), not that Supabase/GA4 themselves work.

**On Windows, start Vitest from the exact path casing on disk** (`D:\\Orgofin\\website`). A lowercase drive letter loads React twice and every component test fails.

## Decision: Vitest (E15.1.1)

The unit/component runner is **Vitest** (over Jest): it reuses Vite's transform pipeline, needs no separate Babel config, and runs TS/JSX out of the box — the lowest-friction fit for this toolchain. It runs with React Testing Library + `@testing-library/jest-dom`, jsdom environment, and the SWC React plugin (mirroring Next's compiler, and sidestepping a Babel peer-dependency conflict). Config: [`vitest.config.ts`](../../vitest.config.ts); shared setup: [`vitest.setup.ts`](../../vitest.setup.ts). Run with `npm run test` (CI) or `npm run test:watch`.

**`testTimeout` is 15s, not the 5s default.** Suites that call `vi.resetModules()` and re-`import()` a module graph pay Vite's transform cost _inside_ the timed window, and parallel workers share that cost — an assertion that measures ~2ms in isolation can approach 5s on a loaded runner. The failure was also misleading: a timed-out test left its mock behind and the next test failed on it, so one slow machine reported two failures. Treat a timeout at 15s as a real bug, not a reason to raise it again — the module-graph reload is the slow part, not the code under test.

## Current Status

Vitest, Playwright (with axe) and Lighthouse all run in CI.

## Future Improvements

None planned.

## TODO

- [x] Choose and configure the unit/component test runner — Vitest (see decision above).
- [x] Add the unit/component test step to the CI pipeline — done (E1.2.2).
- [x] Set up Playwright for E2E — done 2026-08-02 (E1.2.3). Config `playwright.config.ts`, specs in `e2e/`, run with `npm run test:e2e`.
- [x] Wire `@axe-core/playwright` into the E2E suite — done 2026-08-02; every sitemap route, WCAG 2.1 AA.
- [ ] Define a minimum coverage expectation, if any — not yet decided, and coverage percentage should not become a proxy for actual test quality.
- [x] ~~Stabilise the axe contrast checks against the reveal animation~~: resolved 2026-12-29 by removing the reveal animation (ADR-0002).

## References

- [`docs/product/prd.md`](../../docs/product/prd.md) §16 ("testing-ready" codebase requirement)
- [`frontend.md`](./frontend.md)

## Related Documents

- [`accessibility.md`](./accessibility.md)
- [`deployment.md`](./deployment.md)

---

**Last Updated:** 2026-12-29 (thread spec; axe false red resolved)
**Owner:** Orgofin Engineering (TODO: assign a DRI)
