import { type MetadataRoute } from "next";

import { absoluteUrl, siteConfig } from "@/lib/seo/site";
import { PAYROLL_CALCULATOR_ON } from "@/lib/site/payroll-calculator";

/**
 * Programmatic sitemap. As pages ship, add them here with the priority tiers
 * from information-architecture.md §7 (Home 1.0 → HR & Payroll 0.9 →
 * Company Brain/Vision 0.8 → …). Keep this in lockstep with the actual `app/` routes — a drifting
 * sitemap is a documentation/SEO bug. (`/waitlist/thank-you` is deliberately
 * absent: it's a noindex confirmation page.)
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/hr-payroll"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...(PAYROLL_CALCULATOR_ON
      ? [
          {
            url: absoluteUrl("/payroll-calculator"),
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.8,
          },
        ]
      : []),
    {
      url: absoluteUrl("/company-brain"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/vision"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/investors"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/security"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/about"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    // Legal pages are indexable on purpose — a policy nobody can find is not a
    // policy — but they rank last: they exist to be referenced, not discovered.
    {
      url: absoluteUrl("/privacy"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
