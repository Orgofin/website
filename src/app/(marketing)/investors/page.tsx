import { CTABand } from "@/components/sections/CTABand";
import {
  InvestorAccess,
  InvestorsHero,
  MarketSizing,
  RoadmapHorizons,
  SixMoats,
  WhyNowArgument,
  WhyWeWinTeardown,
} from "@/components/sections/investors";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Investors: the case for one company record",
  description:
    "Why now, how big the market is, who else is in it, and the order we plan to build in. Orgofin is pre-launch.",
  path: "/investors",
  image: "/og/investors.png",
});

/**
 * Investors — the full investor thesis (`docs/product/copy.md` §6, IA §3):
 * Why Now → Market → Why We Win → Six Moats → Roadmap → Investor
 * access. No company projections: they are shared privately. /vision's "Investor Overview" link lands here (E11.1.2). The single
 * `<h1>` lives in `InvestorsHero`; the page closes on the shared waitlist
 * `CTABand`.
 */
export default function InvestorsPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <InvestorsHero />
      <WhyNowArgument />
      <MarketSizing />
      <WhyWeWinTeardown />
      <SixMoats />
      <RoadmapHorizons />
      <InvestorAccess />
      <CTABand source="investors-waitlist" />
    </main>
  );
}
