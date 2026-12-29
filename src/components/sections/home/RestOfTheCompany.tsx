import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { SuiteDrawer } from "@/components/sections/SuiteDrawer";

/** The ecosystem, as the ending rather than the opening. */
export function RestOfTheCompany() {
  return (
    <ThreadField className="bg-surface" aria-labelledby="rest-title">
      <Container className="py-20 md:py-32">
        <SectionHeading
          id="rest-title"
          title="Then the rest of the company."
          subtitle="One drawer, eight folders. Only the first is being built. The others are a plan, in this order, and each one only makes sense because of the folders in front of it."
        />
        <SuiteDrawer className="mt-14 md:mt-20" />
        <Link href="/vision" className="link mt-8 inline-block">
          Read where this goes
        </Link>
      </Container>
    </ThreadField>
  );
}
