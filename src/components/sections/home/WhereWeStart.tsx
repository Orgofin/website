import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { CrmNext } from "@/components/sections/CrmNext";
import { StageTable } from "@/components/sections/StageTable";
import { StatusMark } from "@/components/ui/StatusMark";

/** The two products that lead: HR and payroll now, CRM next. */
export function WhereWeStart() {
  return (
    <>
      <ThreadField aria-labelledby="start-title">
        <Container className="pt-20 pb-20 md:pt-36 md:pb-24">
          <SectionHeading
            id="start-title"
            title="We are starting with payday."
            subtitle="It is the one job every company does every month and nobody is allowed to get wrong. So HR and payroll come first, from the first job post to the final settlement."
          />
          <StageTable className="mt-12 md:mt-16" />
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 pl-12">
            <StatusMark status="building" />
            <Link href="/hr-payroll" className="link">
              See what we are building
            </Link>
          </div>
        </Container>
      </ThreadField>
      <ThreadField aria-label="CRM, planned next">
        <Container className="pt-20 pb-24 md:pt-28 md:pb-36">
          <CrmNext />
        </Container>
      </ThreadField>
    </>
  );
}
