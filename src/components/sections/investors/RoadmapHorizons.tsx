import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { RuledList, type RuledItem } from "@/components/sections/RuledList";

/** The five horizons from copy.md §6 (Roadmap); H1 is where Orgofin is today. */
const HORIZONS: readonly RuledItem[] = [
  {
    term: "H1 HRMS Wedge",
    detail: "0–12 months",
  },
  {
    term: "H2 Full-Stack SMB OS",
    detail: "12–36 months",
  },
  {
    term: "H3 AGaaS Platform",
    detail: "36–60 months",
  },
  {
    term: "H4 Company Brain as Platform",
    detail: "5–8 years",
  },
  {
    term: "H5 Enterprise OS",
    detail: "8–12 years",
  },
];

/** The roadmap, as order and timing only. Revenue targets are not published. */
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
