import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { Knot, ThreadField } from "@/components/record/ThreadField";
import { CTABand } from "@/components/sections/CTABand";
import { PageHero } from "@/components/sections/PageHero";
import { SuiteDrawer } from "@/components/sections/SuiteDrawer";
import { createMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Vision: one record for the whole company",
  description:
    "Where Orgofin is going: HR and payroll first, then CRM, then the rest of the company on one shared memory, with software agents doing the routine work and people making the decisions.",
  path: "/vision",
});

/** The long narrative from docs/product/copy.md §5, in order. */
const BEATS: readonly { lead: string; rest: string; className: string }[] = [
  {
    lead: "First, payday.",
    rest: "HR and payroll for Indian companies, from hiring to the final settlement.",
    className: "lg:ml-0",
  },
  {
    lead: "Then, customers.",
    rest: "A CRM that shares the same memory, followed by books, support and everyday work.",
    className: "lg:ml-[12%]",
  },
  {
    lead: "Then, less typing.",
    rest: "Agents take on routine work across departments, and ask before anything that matters.",
    className: "lg:ml-[24%]",
  },
  {
    lead: "Then, other builders.",
    rest: "The Company Brain opens up, so other developers can build on it.",
    className: "lg:ml-[36%]",
  },
];

/** Vision, absorbing the eight suites from the old /products page. */
export default function VisionPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <PageHero
        title="Every company deserves a good memory."
        lead="Companies don’t fail to write things down. They write them down six times, in six places, and lose the reason. We want to end that, one department at a time."
      />

      <ThreadField className="bg-surface" aria-labelledby="order-title">
        <Container className="py-20 md:py-32">
          <SectionHeading
            id="order-title"
            title="In this order."
            subtitle="Only the first step is under way. We would rather do it properly than announce the rest."
          />
          <ol className="mt-14 flex flex-col gap-y-12 lg:mt-20">
            {BEATS.map((beat) => (
              <li
                key={beat.lead}
                data-thread-box=""
                className={cn(
                  "relative pl-12 lg:max-w-[42rem]",
                  beat.className,
                )}
              >
                <Knot className="top-3 left-4 md:top-5" />
                <h3 className="text-display-lg width-poster">{beat.lead}</h3>
                <p className="text-body-lg text-fg-muted mt-2 max-w-[32rem]">
                  {beat.rest}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </ThreadField>

      <ThreadField aria-labelledby="drawer-title">
        <Container className="py-20 md:py-32">
          <SectionHeading
            id="drawer-title"
            title="The whole drawer."
            subtitle="Eight folders. The solid one is in development; the dashed ones are planned."
          />
          <SuiteDrawer className="mt-14 md:mt-20" />
          <p className="text-body-md text-fg-muted mt-8">
            Investing in this?{" "}
            <Link href="/investors" className="link">
              Read the investor overview
            </Link>
            .
          </p>
        </Container>
      </ThreadField>

      <CTABand source="vision-waitlist" />
    </main>
  );
}
