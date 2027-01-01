import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { RuledList, type RuledItem } from "@/components/sections/RuledList";

/** The eight-competitor teardown from `docs/product/prd.md` §3.5. */
const TEARDOWN: readonly RuledItem[] = [
  {
    term: "Zoho",
    detail: "Dozens of apps, with agents added on top.",
  },
  {
    term: "Salesforce",
    detail: "$150–300 per user, poor India SMB fit, AI is CRM-only.",
  },
  {
    term: "SAP / Oracle",
    detail: "₹50L+ implementations, monolithic, SMB-hostile.",
  },
  {
    term: "Microsoft 365 + Copilot",
    detail:
      "Collaboration-only; Copilot is document-centric, not process-aware.",
  },
  {
    term: "Freshworks",
    detail: "Not truly unified — no Company Brain, no Finance or compliance.",
  },
  {
    term: "Darwinbox / Keka",
    detail: "HR-first suites; finance, sales and support live elsewhere.",
  },

  {
    term: "HubSpot",
    detail: "CRM-only, no unified brain, no India compliance.",
  },
];

/** Why We Win. Headline from `docs/product/copy.md` §6. */
export function WhyWeWinTeardown() {
  return (
    <ThreadField className="bg-surface" aria-labelledby="why-we-win-title">
      <Container className="flex flex-col gap-8 py-20 md:py-28">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="why-we-win-title"
            title={
              <>Every competitor connects tools. We started with the brain.</>
            }
          />
          <RuledList items={TEARDOWN} />
        </div>
      </Container>
    </ThreadField>
  );
}
