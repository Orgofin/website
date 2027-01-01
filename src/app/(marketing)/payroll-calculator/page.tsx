import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { CTABand } from "@/components/sections/CTABand";
import { PayrollCalculator } from "@/components/sections/payroll-calculator/PayrollCalculator";
import { RuledList, type RuledItem } from "@/components/sections/RuledList";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { RULES } from "@/lib/payroll/calculate";
import { createMetadata } from "@/lib/seo/metadata";
import { mailtoUrl } from "@/lib/site/contact";
import { PAYROLL_CALCULATOR_ON } from "@/lib/site/payroll-calculator";

export const metadata = createMetadata({
  title: "PF, ESI and gratuity calculator for India",
  description:
    "Type one salary and get PF, ESI and gratuity, with the reason under every figure. Free, no sign-up, and nothing you type leaves your device.",
  path: "/payroll-calculator",
  image: "/og/payroll-calculator.png",
  keywords: [
    "PF calculator",
    "ESI calculator",
    "gratuity calculator India",
    "EPF wage ceiling 25000",
  ],
});

const HOW: readonly RuledItem[] = [
  {
    term: "Wages",
    detail:
      "Basic pay and DA. If allowances are more than half of total pay, the extra is added back, so wages are never less than half. This has applied since 21 November 2025.",
  },
  {
    term: "PF",
    detail:
      "12% from the employee and 12% from the company. The company’s part is split: 8.33% of wages goes to pension, up to the limit, and the rest to PF. The limit went from ₹15,000 to ₹25,000 on 17 September 2026.",
  },
  {
    term: "ESI",
    detail:
      "0.75% from the employee and 3.25% from the company, when wages are ₹21,000 a month or less.",
  },
  {
    term: "Gratuity",
    detail:
      "Fifteen days of the last wages for each year, up to ₹20 lakh. Permanent staff need five years. Fixed-term staff need one.",
  },
];

const LEFT_OUT: readonly RuledItem[] = [
  {
    term: "The company’s own charges",
    detail:
      "PF administration and insurance charges, which the company pays on top.",
  },
  {
    term: "Who can stay out of PF",
    detail:
      "Someone who has never been in PF and joins on wages above the limit may not have to be enrolled. Pension can differ for them too.",
  },
  {
    term: "ESI exceptions",
    detail:
      "The limit is ₹25,000 for people with a disability. Very low daily wages are exempt from the employee’s share. Someone whose pay crosses the limit stays covered until the end of the half-year.",
  },
  {
    term: "Gratuity exceptions",
    detail:
      "There is no minimum service after a death or a disabling injury. Your state may have its own rules too.",
  },
  {
    term: "A finer point on wages",
    detail:
      "The company’s PF share may also count towards total pay in the half-of-total test. That can raise wages a little.",
  },
];

/** Where the rules came from. The fuller record: docs/product/payroll-rules.md. */
const SOURCES: readonly { label: string; href: string }[] = [
  {
    label: "Code on Social Security, 2020",
    href: "https://www.indiacode.nic.in/bitstream/123456789/16823/1/aA2020-36.pdf",
  },
  {
    label: "Labour ministry, PF limit, September 2026",
    href: "https://www.labour.gov.in/static/uploads/2026/09/4f607a88c5342aeb980c6b999997caab.pdf",
  },
  {
    label: "Labour ministry, questions on the new codes",
    href: "https://www.labour.gov.in/static/uploads/2026/03/a4ccf4c6d97c4f1f36a6d83f8c64213d.pdf",
  },
  {
    label: "ESIC, contribution rates",
    href: "https://esic.gov.in/contribution",
  },
];

/** A free tool that does what the product is meant to: explain its figures. */
export default function PayrollCalculatorPage() {
  if (!PAYROLL_CALCULATOR_ON) notFound();

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <ThreadField enter="start" aria-labelledby="page-title">
        <Container className="pt-12 pb-20 md:pt-20 md:pb-28">
          <div className="grid grid-cols-1 items-end gap-x-16 gap-y-6 lg:grid-cols-12">
            <Heading
              id="page-title"
              level={1}
              size="display-xl"
              balance
              className="lg:col-span-7"
            >
              One salary. PF, ESI and gratuity.
            </Heading>
            <Text size="body-lg" className="max-w-[36rem] lg:col-span-5">
              Type it once. Every answer says which rule it came from, so you
              can check our working.
            </Text>
          </div>
          <div className="mt-12 md:mt-16">
            <PayrollCalculator />
          </div>
        </Container>
      </ThreadField>

      <ThreadField className="bg-surface" aria-labelledby="how-title">
        <Container className="grid grid-cols-1 gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="how-title"
              title="The rules it uses."
              subtitle={`As we read them on ${RULES.asOf}.`}
            />
            <ul className="mt-6 flex flex-col gap-2">
              {SOURCES.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="link text-body-md">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <RuledList items={HOW} className="lg:col-span-8" />
        </Container>
      </ThreadField>

      <ThreadField aria-labelledby="left-out-title">
        <Container className="grid grid-cols-1 gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="left-out-title"
              title="What it leaves out."
              subtitle="This is an estimate, not advice. Check with your accountant before you pay anyone."
            />
            <Text className="mt-6">
              Found a mistake?{" "}
              <a href={mailtoUrl("Payroll calculator")} className="link">
                Tell us
              </a>{" "}
              and we will fix it.
            </Text>
          </div>
          <RuledList items={LEFT_OUT} className="lg:col-span-8" />
        </Container>
      </ThreadField>

      <CTABand
        source="payroll-calculator-waitlist"
        title="Now imagine nobody had to type it."
        subtitle="We are building HR and payroll that works this way for a whole company. Leave your work email and we will write when there is something to try."
      />
    </main>
  );
}
