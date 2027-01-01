import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { CrmNext } from "@/components/sections/CrmNext";
import { CTABand } from "@/components/sections/CTABand";
import { Payslip } from "@/components/sections/hr-payroll/Payslip";
import { PageHero } from "@/components/sections/PageHero";
import { RuledList, type RuledItem } from "@/components/sections/RuledList";
import { StageTable } from "@/components/sections/StageTable";
import { StatusMark } from "@/components/ui/StatusMark";
import { createMetadata } from "@/lib/seo/metadata";
import { PAYROLL_CALCULATOR_ON } from "@/lib/site/payroll-calculator";

export const metadata = createMetadata({
  title: "HR and payroll software for Indian companies, in development",
  description:
    "HR and payroll from the first job post to the final settlement, with PF, ESI, professional tax and TDS designed in. In development, not yet available.",
  path: "/hr-payroll",
  image: "/og/hr-payroll.png",
});

const COMPLIANCE: readonly RuledItem[] = [
  {
    term: "PF and ESI",
    detail:
      "Form 11 and ESI registration handled when someone joins, then challans prepared from the same payroll run.",
  },
  {
    term: "TDS",
    detail:
      "Worked out each month as part of payroll, so the year-end certificate is a print-out and not a project.",
  },
  {
    term: "PT and LWF",
    detail:
      "Professional tax and labour welfare fund, which change with the state each person works in.",
  },
  {
    term: "Gratuity",
    detail: "Calculated in the final settlement, along with unused leave.",
  },
];

/**
 * HR & Payroll: the page for the product being built, replacing /products.
 * Facts from lib/content/products.ts; nothing here is described as available.
 */
export default function HrPayrollPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <PageHero
        title="A payslip that can explain itself."
        lead="We are building HR and payroll for Indian companies first. Every figure is meant to trace back to the record it came from, so a question about pay takes a minute and not an afternoon."
      >
        <Payslip />
      </PageHero>

      <ThreadField className="bg-surface" aria-labelledby="stages-title">
        <Container className="py-20 md:py-32">
          <SectionHeading
            id="stages-title"
            title="Seven stages, one record."
            subtitle="This is the scope we are building toward, from the first job post to the last day. It is a plan of work, not a list of finished features."
          />
          <StageTable className="mt-12 md:mt-16" />
          <StatusMark status="building" className="mt-8 pl-12" />
        </Container>
      </ThreadField>

      <ThreadField aria-labelledby="compliance-title">
        <Container className="grid grid-cols-1 gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="compliance-title"
              title="The parts nobody wants to get wrong."
              subtitle="Indian payroll is mostly rules. We are designing for them from the first version, because adding them later is how spreadsheets survive."
            />
            {PAYROLL_CALCULATOR_ON && (
              <Link
                href="/payroll-calculator"
                className="link text-body-lg mt-6 inline-block"
              >
                Try the PF, ESI and gratuity calculator
              </Link>
            )}
          </div>
          <RuledList items={COMPLIANCE} className="lg:col-span-8" />
        </Container>
      </ThreadField>

      <ThreadField className="bg-surface" aria-label="CRM, planned next">
        <Container className="py-20 md:py-32">
          <CrmNext />
        </Container>
      </ThreadField>

      <CTABand
        source="hr-payroll-waitlist"
        title="Tell us how payday works at your company."
        subtitle="Leave your work email. We will write when there is something to try, and the first thing we will ask is what goes wrong on the 30th."
      />
    </main>
  );
}
