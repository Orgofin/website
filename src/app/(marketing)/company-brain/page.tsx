import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { AskWhy } from "@/components/sections/AskWhy";
import { CTABand } from "@/components/sections/CTABand";
import { HandoverNote } from "@/components/sections/exhibits/HandoverNote";
import { PageHero } from "@/components/sections/PageHero";
import { RuledList, type RuledItem } from "@/components/sections/RuledList";
import { StatusMark } from "@/components/ui/StatusMark";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Company Brain: the memory under every record",
  description:
    "The Company Brain is the shared memory Orgofin is designing: who changed what, when and why, across people, customers and money. How it is meant to work, and where people stay in charge.",
  path: "/company-brain",
});

const REMEMBERS: readonly RuledItem[] = [
  {
    term: "People",
    detail:
      "Their role, their skills, who they report to and what they are paid.",
  },
  {
    term: "Customers",
    detail:
      "What they bought, what they were promised and what they still owe.",
  },
  {
    term: "Money",
    detail:
      "Every transaction, with the cost centre and GST category it belongs to.",
  },
  {
    term: "Documents",
    detail: "Found by what they mean, not by what someone named the file.",
  },
  { term: "Approvals", detail: "Who said yes, on what day, to exactly what." },
  {
    term: "Decisions",
    detail:
      "The reasoning, not only the outcome. This is the part that usually leaves with people.",
  },
];

const AGENTS: readonly RuledItem[] = [
  {
    term: "HR operations",
    detail: "Joining, leaving, leave requests and payroll questions.",
    note: "First release",
  },
  {
    term: "Finance",
    detail:
      "Matches bank statements, flags what looks odd, prepares GST reports.",
    note: "Second",
  },
  {
    term: "Sales",
    detail: "Fills in lead details, drafts proposals, follows up quiet deals.",
    note: "Second",
  },
  {
    term: "Support",
    detail: "Answers simple tickets and passes on the rest.",
    note: "Second",
  },
  {
    term: "Compliance",
    detail: "Watches for rule changes and prepares returns.",
    note: "Third",
  },
  {
    term: "Daily briefing",
    detail: "What changed overnight, for whoever runs the company.",
    note: "Third",
  },
];

/**
 * Company Brain, absorbing the old /platform page. It is a design, not a
 * release (docs/product/prd.md: "concept only"), and the page says so.
 */
export default function CompanyBrainPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <PageHero
        title="When people leave, the reasons shouldn’t."
        lead="Most companies know what was decided. Few can say why, once the person who decided has moved on. The Company Brain is our design for a memory that every record shares and nobody has to maintain."
        footer={<StatusMark status="building">In design</StatusMark>}
      >
        <HandoverNote />
      </PageHero>

      <AskWhy />

      <ThreadField aria-labelledby="remembers-title">
        <Container className="grid grid-cols-1 gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-12">
          <SectionHeading
            id="remembers-title"
            title="What it is designed to remember."
            className="lg:col-span-4"
          />
          <RuledList items={REMEMBERS} className="lg:col-span-8" />
        </Container>
      </ThreadField>

      <ThreadField className="bg-surface" aria-labelledby="agents-title">
        <Container className="py-20 md:py-32">
          <SectionHeading
            id="agents-title"
            title="Agents do the typing. People say yes."
            subtitle="Once the memory exists, software agents can act on it. Each one is designed to stop and ask before anything that matters: a payroll run above ₹10 lakh, for example, always waits for a person. None of them is released."
          />
          <RuledList items={AGENTS} className="mt-12 md:mt-16" />
          <StatusMark status="planned" subject="Agents" className="mt-8" />
        </Container>
      </ThreadField>

      <CTABand
        source="company-brain-waitlist"
        title="What would you ask your company?"
        subtitle="Leave your work email. When there is something to try, bring us the question nobody at your company can answer."
      />
    </main>
  );
}
