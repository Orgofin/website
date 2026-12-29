import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { RuledList, type RuledItem } from "@/components/sections/RuledList";

/** The five horizons from copy.md §6 (Roadmap & Targets); H1 is where Orgofin is today. */
const HORIZONS: readonly RuledItem[] = [
  {
    term: "H1 HRMS Wedge",
    detail: "0–12 months",
    note: "$2–5M ARR",
  },
  {
    term: "H2 Full-Stack SMB OS",
    detail: "12–36 months",
    note: "$20–40M ARR",
  },
  {
    term: "H3 AGaaS Platform",
    detail: "36–60 months",
    note: "$100–200M ARR",
  },
  {
    term: "H4 Company Brain as Platform",
    detail: "5–8 years",
    note: "$500M+ ARR",
  },
  {
    term: "H5 Enterprise OS",
    detail: "8–12 years",
    note: "$1B+ ARR",
  },
];

/**
 * Roadmap & Targets the five horizons with revenue targets. Copy verbatim
 * from `docs/product/copy.md` §6.
 */
export function RoadmapHorizons() {
  return (
    <ThreadField
      className="bg-surface"
      aria-labelledby="roadmap-horizons-title"
    >
      <Container className="flex flex-col gap-8 py-20 md:py-28">
        <SectionHeading
          id="roadmap-horizons-title"
          title={<>The path from HRMS wedge to Enterprise OS.</>}
        />

        <RuledList items={HORIZONS} />
      </Container>
    </ThreadField>
  );
}
