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
  title: "Investors — Category-Defining Enterprise AI, India-First",
  description:
    "Orgofin is building the Company Brain and Agent-as-a-Service platform for a $500B+ market. See our thesis, market sizing, moats, and roadmap.",
  path: "/investors",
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
