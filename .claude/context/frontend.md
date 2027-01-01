# Frontend Architecture

> **Purpose:** Defines how the Orgofin website codebase is organized — folders, component tiers, rendering strategy, and the seven cross-cutting strategies (images, SEO, accessibility, performance, state, animation, deployment) every implementation must follow.
> **Applies to:** anyone (human or Claude) writing frontend code in this repository.

**Status:** Implemented. What exists is catalogued in [`frontend-infrastructure.md`](../../docs/architecture/frontend-infrastructure.md).
**Grounded in:** [`docs/product/prd.md`](../../docs/product/prd.md) (tech stack, non-negotiables), [`design-system.md`](./design-system.md) (tokens), [`information-architecture.md`](./information-architecture.md) (page/route list), [`docs/product/copy.md`](../../docs/product/copy.md) (content that populates these components).

Stack per the PRD: Next.js (App Router), React, TypeScript, Tailwind CSS, Supabase, Vercel, ESLint, Prettier, Husky, GitHub Actions. Frontend-first — no dedicated backend yet, but the architecture must isolate that boundary cleanly so a future NestJS/Go backend can slot in without touching components or pages (see §11).

---

## Responsibilities

This document owns: folder structure, component hierarchy/tiering rules, and the seven strategies below. It does **not** own visual tokens (see `design-system.md`), copy voice (see `branding.md`), or the page/route inventory itself (see `information-architecture.md`) — it only defines how those get _implemented_ in code.

---

## 1. Folder Structure

App Router, feature-oriented, `src/`-rooted (matches the existing empty `src/` directory in the repo).

```
src/
├── app/
│   ├── (marketing)/      # pages sharing the header, footer and small-screen block
│   ├── waitlist/         # confirmation page, no chrome
│   ├── api/              # waitlist, data-room, health
│   └── globals.css       # design tokens, the source of truth
├── components/
│   ├── record/           # the thread and the papers: the site's visual system
│   ├── ui/               # primitives
│   ├── molecules/        # small, content-agnostic compositions
│   ├── layout/           # chrome and layout primitives
│   ├── sections/         # page sections; shared ones at the root, page-specific ones in folders
│   ├── forms/  consent/  analytics/  seo/  feedback/
├── fonts/                # the rupee sign (design-system.md §1)
├── hooks/
└── lib/
    ├── content/          # product facts that more than one page states
    ├── supabase/         # the ONLY importer of @supabase/*
    ├── api/              # everything else goes through here (§11)
    └── analytics/  consent/  legal/  seo/  site/
```

Anek Latin and Geist Mono load through `next/font/google`, which self-hosts them at build time. The one hand-placed font is the rupee sign in `src/fonts/`.

**Rule:** `lib/supabase/*` is the only place `@supabase/supabase-js` is ever imported. No component, page, or API route imports it directly — everything goes through `lib/api/*` (see §11).

---

## 2. Component Hierarchy

Four tiers. Composition flows one way, and a lower tier never imports a higher one:

```
Pages → Sections → Molecules and record/ → Primitives
```

- **Primitives (`ui/`)**: no copy, no business logic, tokens only.
- **Molecules and `record/`**: a specific shape, content passed in.
- **Sections**: own their copy. A section is a `ThreadField` with a `Container` inside.
- **Pages**: put sections in order and set metadata. Product facts come from `lib/content/`, never typed into a page.

## 3. Reusable Components

Listed in [`frontend-infrastructure.md`](../../docs/architecture/frontend-infrastructure.md). A section moves to the root of `sections/` when a second page uses it, not before.

---

## 4. Layout Strategy

- **Root layout** (`app/layout.tsx`): fonts, skip link, site-wide JSON-LD, consent banner, analytics.
- **Marketing layout** (`app/(marketing)/layout.tsx`): `Navbar`, `Footer`, and `MobileBlockScreen` for widths below 320px.
- **Fields run full width; `Container` sets the measure.** No page sets its own container width.
- **No `loading.tsx`.** Pages are static, and a loading boundary hid them from visitors without JavaScript.
- **Legal pages** reuse the same marketing layout — no separate chrome, just simpler section content — avoiding an unnecessary second layout for two pages.
- **Investor Data Room** is not a separate layout; it's the `/investors/data-room` page rendering a gate component before its content, inside the normal marketing shell — keeps it discoverable and on-brand rather than feeling like a different product.

---

## 5. Image Optimization

- `next/image` everywhere, always with explicit `width`/`height` or a `fill` container with a fixed `aspect-ratio` — no layout-shift-prone images.
- Automatic AVIF/WebP negotiation via Next's built-in image pipeline; responsive `sizes` attributes matched to the `design-system.md` §9 breakpoint tokens.
- Icons are inline SVG **components** (not `<img>`/`next/image`), so stroke color can be `currentColor` and follow the design-system's icon color rule (§6) — themeable, crisp at any DPI, zero network request.
- The papers are HTML and CSS, not pictures of documents. The text in them is real, selectable and translatable.
- One static share image per main page, `public/og/<page>.png`, built by `scripts/build-share-images.mjs` from the page's own headline and exhibit. Home and the legal pages use `default.png`.
- Founder photos (Team page) and any blog imagery go through the same `next/image` pipeline — no exceptions for "it's just a headshot."

---

## 6. SEO Strategy

- **Per-route metadata** via Next's `generateMetadata`, sourced from the SEO title/description already drafted per page in [`docs/product/copy.md`](../../docs/product/copy.md) — centralized defaults + per-page overrides live in `lib/seo/metadata.ts` so tone/format stays consistent.
- `app/sitemap.ts` and `app/robots.ts` generated programmatically; `/investors/data-room` and any other gated route excluded (`noindex, nofollow`), per the flag already raised in the copy deck.
- **Structured data (JSON-LD)** via a shared `<StructuredData>` component: `Organization` schema in the root layout, `Article` schema per blog post, `BreadcrumbList` on Blog, `JobPosting` once real roles exist.
- **Canonical URLs** set on every page.
- **Static generation (SSG)** for all marketing pages and blog posts at build time (`generateStaticParams` for `blog/[slug]`) — nothing SEO-relevant is client-rendered only.
- Interactive sections render their default state on the server, so a crawler and a visitor without JavaScript read the full story.
- Blog content authored as MDX with frontmatter (`title`, `description`, `date`, `category`) — this is also where the GTM-plan SEO engine (PF/TDS/GST calculators, per [`docs/product/prd.md`](../../docs/product/prd.md) §3.8) actually lives.

---

## 7. Accessibility Strategy

- Semantic landmarks (`header`/`nav`/`main`/`footer`) in every layout; a real skip-to-content link, not a hidden one that silently fails focus.
- Reduced motion is handled in two places only: a global rule in `globals.css` and `ThreadField`.
- Forms: every `Input`/`Textarea` has a real `<label htmlFor>`, validation errors are linked via `aria-describedby`, and submit success/error states (per the copy deck's exact microcopy) are announced through an `aria-live="polite"` region, not just a visual toast.
- Focus management: modal/dialog primitives (data-room gate, mobile nav) trap and restore focus correctly on open/close.
- The thread is `aria-hidden`. Everything it implies is also said in words.
- Every design-system color/spacing/focus token is already vetted for WCAG AA (`design-system.md` §8) — components consume tokens exclusively, never ad hoc hex/px values, so contrast compliance is structural rather than something to audit per component after the fact.
- Automated regression: `@axe-core/react` in development, and an axe pass wired into Playwright E2E runs in CI (see §11) so accessibility regressions fail a build the same way a broken test would.

---

## 8. Performance Strategy

- **Server Components by default.** `"use client"` is opt-in, reserved for components that need interactivity, animation state, or browser APIs (forms, the menu, the thread and the three interactive sections) — everything else (most Section content) ships zero client JS.
- **No heavy dependencies.** There is no animation, graph or icon-font library to split.
- **The thread measures lazily.** Each section is measured as it comes within a screen of view, which keeps layout work out of page load.
- **Fonts:** one preloaded variable face, plus the rupee sign on its own (design-system.md §1). Fonts are the largest thing on the page, so a new face or script needs a reason.
- **Third-party scripts** (GA4) loaded via the first-party `@next/third-parties/google` `GoogleAnalytics` integration (`src/components/analytics/`), which wraps `next/script` `afterInteractive` and additionally fires pageviews on App Router client-side navigations. It is mounted in the root layout but env-gated: it renders nothing unless `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set (Production only, per Vercel scoping). This supersedes the earlier hand-rolled `next/script` plan and, as an accepted trade-off, forecloses the speculative Partytown `strategy="worker"` offload (backlog E14.3) — the integration doesn't expose it, and Partytown's GA4 support is notoriously fragile.
- **Caching:** static assets (fonts, icons, images) served with long-lived, content-hashed cache headers off Vercel's CDN; blog/marketing pages are statically generated and revalidated on content change, not rendered per-request.
- **Lighthouse CI gate** in the deploy pipeline enforcing the PRD §6 targets (Performance 95+, Accessibility/SEO/Best Practices 100) before merge — a regression here fails the build, not just a post-launch audit finding.

---

## 9. State Management

Deliberately minimal — this is a marketing/content site, not an authenticated application, and the architecture shouldn't reach for app-scale state tooling it doesn't need yet.

- **Theme:** `data-theme` on `<html>` is the source of truth, read by CSS, set before paint by an inline script and changed by `ThemeToggle` ([`lib/theme`](../../src/lib/theme/index.ts), ADR-0003). No provider or context.
- **Interactive sections** (the chosen event, the approval, the chosen phrase): local `useState`.
- **Form state:** React Hook Form + Zod per form (`WaitlistForm`, `DemoRequestForm`, `PartnerApplicationForm`, `NewsletterInline`) — state lives inside each form component; no shared form store.
- **Server-derived data** (live waitlist count for the social-proof counter, blog post listings): fetched directly in Server Components from Supabase at request/build time — no client data-fetching library (no React Query/SWR) since there's no authenticated, frequently-refetched surface yet.
- **No Redux/Zustand/Jotai.** Explicitly called out as a deliberate omission, not an oversight — introducing a global store now would be solving a problem this site doesn't have. Revisit only if/when a genuine authenticated customer dashboard gets built post-backend-migration.
- **Analytics:** fire-and-forget calls from `lib/analytics/trackEvent()` — not modeled as state at all.
- **Analytics consent:** a module-level external store (`lib/consent/store.ts`), persisted via `localStorage` (key `orgofin-analytics-consent`), read in components through `useConsent()` (`useSyncExternalStore`) and directly by `trackEvent`. **Deliberately not context** — a context would force `trackEvent` to become a hook and every call site to thread it through, breaking the "analytics is not state" rule directly above. Cross-tab changes sync via a `storage` listener. `GoogleAnalytics` mounts only on `granted`, so no Google script or cookie exists before the visitor accepts. **Implemented** 2026-07-24.

---

## 10. Animation Strategy

The philosophy is in [`animations.md`](./animations.md) and the thread's rules in [`design-system.md`](./design-system.md) §6. In code: `ThreadField` measures, `route.ts` routes, and CSS plus one `element.animate()` draws. There is no animation library.

---

## 11. Deployment Strategy

- **Host:** Vercel, connected to the GitHub repo, matching the existing branch model from `README.md` (`main` → production, `uat` → staging, `dev` → development) — each branch maps to its own Vercel environment, and every PR gets an automatic preview deployment for design/copy review before merge.
- **CI (GitHub Actions):** lint (ESLint) → format check (Prettier) → type-check (`tsc --noEmit`) → unit tests → Playwright E2E + axe accessibility pass → build → Lighthouse CI gate (PRD §6 thresholds). All required to pass before merge; nothing is merged on a green build alone if Lighthouse regresses.
- **Local gate:** Husky pre-commit runs lint + format on staged files; pre-push runs type-check — catches regressions before they even reach CI.
- **Environment variables** (Supabase URL/anon key, GA4 measurement ID) managed per-environment in Vercel's dashboard — never committed, never shared verbatim between preview and production if the Supabase project is split (see below).
- **Supabase environment isolation:** implemented as two separate projects (prod backs Production; a shared non-prod project backs uat/dev/previews), scoped per-environment in Vercel, so test waitlist submissions never pollute the real investor-facing signup count. Details in `.claude/context/deployment.md`.
- **Rollback:** Vercel's instant rollback to the prior deployment if a production issue surfaces — no manual redeploy-from-git-history needed.
- **Global delivery:** Vercel's edge network naturally serves the India/UK/US audience without extra configuration; OG image generation and any edge-eligible API routes (e.g., waitlist submission) run at the edge for low latency across all three regions.
- **The backend-migration seam (per PRD §5's explicit future-proofing requirement):** components and pages never import `@supabase/*` directly — they only ever call functions in `lib/api/*` (e.g., `submitWaitlist()`, `requestDemo()`). Today, those functions call Supabase directly. When a NestJS/Go backend eventually replaces Supabase for these operations, only the _internals_ of `lib/api/*` change to call the new backend's REST/RPC endpoints instead — no component, page, or form is touched. This seam is the entire point of the "frontend-first, backend-agnostic" architecture and is enforced structurally by the folder boundary in §1, not just by convention.

---

## Design Decisions

The calls to preserve: Server Components by default (§8); one-way tiers (§2); product facts in one file (§2); no animation library (§10); and the `lib/api/*` seam as the only boundary a backend migration touches (§11).

## Current Status

Implemented. The routes are listed in [`information-architecture.md`](./information-architecture.md) §1.

## Future Improvements

- None planned.

## TODO

- [x] Confirm Supabase environment isolation strategy — decided 2026-07-08: two separate projects (prod + non-prod), scoped per-environment in Vercel. See `.claude/context/deployment.md` (Supabase Environment Isolation).

## References

- [`docs/product/prd.md`](../../docs/product/prd.md) — tech stack mandate and non-negotiables
- [`design-system.md`](./design-system.md) — tokens this architecture consumes
- [`information-architecture.md`](./information-architecture.md) — the route inventory this folder structure implements
- [`docs/product/copy.md`](../../docs/product/copy.md) — content populating these components

## Related Documents

- [`coding-standards.md`](./coding-standards.md)
- [`accessibility.md`](./accessibility.md)
- [`seo.md`](./seo.md)
- [`deployment.md`](./deployment.md)

---

**Last Updated:** 2026-12-30 (ADR-0003: dark theme)
**Owner:** Orgofin Engineering (TODO: assign a DRI)
