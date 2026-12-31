import { env } from "@/env";

/**
 * Centralized site metadata — the single source for name, description, canonical
 * origin, and social defaults. Everything SEO-related (metadata builder,
 * sitemap, robots, structured data) reads from here so nothing is hardcoded in
 * two places.
 *
 * Canonical origin decided 2026-07-08: the apex `orgofin.com` (www redirects to
 * it). See docs/deployment/custom-domain-setup.md. `NEXT_PUBLIC_SITE_URL` is set
 * to this in Vercel Production; the fallback below keeps metadata correct in
 * builds where the var is unset. Attaching the DNS is still pending (E13.1.3).
 * No social handle is published until a founder confirms the account is ours
 * (docs/launch/founder-inputs.md A5): a guessed one credits every shared link
 * to whoever owns it.
 */
const FALLBACK_URL = "https://orgofin.com";

export const siteConfig = {
  name: "Orgofin",
  url: env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_URL,
  title: {
    default: "Orgofin: tell your company once",
    template: "%s — Orgofin",
  },
  description:
    "HR and payroll software for Indian companies, with CRM next. Change one record and every other one follows. In development; early access is open.",
  locale: "en_US",
  /** Share image for pages without their own (scripts/build-share-images.mjs). */
  ogImage: "/og/default.png",
  keywords: [
    "Orgofin",
    "HR software India",
    "payroll software India",
    "PF ESI TDS payroll",
    "CRM India",
    "Company Brain",
  ],
} as const;

/** Join a path onto the canonical origin, producing an absolute URL. */
export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}
