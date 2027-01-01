import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { CTABand } from "@/components/sections/CTABand";
import { RedactedRecord } from "@/components/sections/exhibits/RedactedRecord";
import { PageHero } from "@/components/sections/PageHero";
import { RuledList, type RuledItem } from "@/components/sections/RuledList";
import { StatusMark } from "@/components/ui/StatusMark";
import { DATA_RETENTION_MONTHS } from "@/lib/legal/constants";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Security: what is true today and what we are designing",
  description:
    "How this website handles your data today, and how the product is being designed to handle payroll data: residency, consent, audit trails and approvals.",
  path: "/security",
  image: "/og/security.png",
});

/** Facts about THIS website. Each is verifiable in the code; see
 *  docs/legal/data-processing-inventory.md. */
const TODAY: readonly RuledItem[] = [
  {
    term: "One field",
    detail: "The early access form asks for your work email and nothing else.",
  },
  {
    term: "Your choice",
    detail:
      "Analytics loads only if you accept it. Say no and no analytics script runs.",
  },
  {
    term: `${DATA_RETENTION_MONTHS} months`,
    detail:
      "How long we keep a sign-up. After that it is deleted automatically.",
  },
  {
    term: "Never sent on",
    detail:
      "What you type into a form is not passed to analytics. The code has no field for it.",
  },
];

/** Design intent for the PRODUCT, which is not released. */
const DESIGNED: readonly RuledItem[] = [
  {
    term: "Where it lives",
    detail:
      "We plan to keep customer data in the region the customer works in: India, the UK or the US.",
  },
  {
    term: "Who did what",
    detail:
      "Every approval, document and agent action is meant to leave a record, with a name and a time.",
  },
  {
    term: "Consent",
    detail:
      "Designed for the Digital Personal Data Protection Act from the start, including how consent is given and withdrawn.",
  },
  {
    term: "Identity",
    detail:
      "Aadhaar e-KYC is planned as part of joining, so identity papers don’t travel by email.",
  },
  {
    term: "Filing",
    detail:
      "GST e-invoices are planned to go straight to the government portal, not out through a spreadsheet.",
  },
];

/** Split on purpose into what is true and what is intended (ADR 0002). */
export default function SecurityPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <PageHero
        title="Ask us hard questions about payroll data."
        lead="Salaries, bank accounts, identity papers: few things a company holds are more private. So this page keeps two lists apart. What is true of this website now, and what we are designing into the product."
      >
        <RedactedRecord />
      </PageHero>

      <ThreadField className="bg-surface" aria-labelledby="today-title">
        <Container className="grid grid-cols-1 gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-12">
          <SectionHeading
            id="today-title"
            title="True of this website, today."
            className="lg:col-span-4"
          />
          <div className="lg:col-span-8">
            <RuledList items={TODAY} />
            <Link href="/privacy" className="link mt-7 inline-block">
              Read the privacy policy
            </Link>
          </div>
        </Container>
      </ThreadField>

      <ThreadField className="field-ink" aria-labelledby="designed-title">
        <Container className="grid grid-cols-1 gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-12">
          <SectionHeading
            id="designed-title"
            title="Designed into the product."
            subtitle="Orgofin is pre-launch, so these are commitments about how we are building, not claims about something you can inspect yet."
            className="lg:col-span-4"
          />
          <div className="lg:col-span-8">
            <RuledList items={DESIGNED} />
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              <StatusMark status="building" />
              <Link href="/contact" className="link">
                Ask about a requirement of your own
              </Link>
            </div>
          </div>
        </Container>
      </ThreadField>

      <CTABand source="security-waitlist" />
    </main>
  );
}
