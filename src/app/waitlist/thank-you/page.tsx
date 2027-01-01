import { type Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { Knot, ThreadField } from "@/components/record/ThreadField";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { CONTACT_EMAIL, mailtoUrl } from "@/lib/site/contact";

// Confirmation page (E11.3.2): reached only after a signup, kept out of the
// primary nav and out of search results.
export const metadata: Metadata = {
  title: "You’re on the list",
  robots: { index: false, follow: false },
};

/** Starting points, because a blank email is harder to write than a reply. */
const PAYDAY_PROBLEMS = [
  "Someone joined or left mid-month",
  "The PF or ESI numbers don’t match",
  "Attendance and leave arrive late",
  "Everyone asks what a deduction is",
  "Something else",
] as const;

export default function WaitlistThankYouPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <ThreadField exit="end" className="flex flex-1 items-center">
        <Container className="flex flex-col items-start gap-8 py-24">
          <Link href="/" aria-label="Orgofin home">
            <Logo />
          </Link>
          <div data-thread-box="" className="relative mt-8 pl-12">
            <Knot className="top-5 left-4 md:top-12" />
            <Heading level={1} size="display-2xl" balance>
              Got it. You only had to tell us once.
            </Heading>
            <Text size="body-lg" className="mt-6 max-w-[32rem]">
              You’re on the list. We will write when there is something real to
              try.
            </Text>
          </div>
          <section
            aria-labelledby="payday-title"
            className="w-full max-w-[44rem] pl-12"
          >
            <Heading id="payday-title" level={2} size="heading-lg">
              One question: what goes wrong on payday?
            </Heading>
            <Text tone="muted" className="mt-3 max-w-[32rem]">
              Pick the closest and add a line or two. It opens an email to us,
              and it helps decide what we build first.
            </Text>
            <ul className="border-fg mt-6 border-t-2">
              {PAYDAY_PROBLEMS.map((problem) => (
                <li key={problem} className="border-border border-b">
                  <a
                    href={mailtoUrl(
                      `Payday: ${problem}`,
                      `On payday: ${problem}.\n\nWhat happens is: `,
                    )}
                    className="text-heading-md width-heading hover:text-accent flex min-h-14 items-center py-3 underline-offset-4 transition-colors hover:underline"
                  >
                    {problem}
                  </a>
                </li>
              ))}
            </ul>
            <Text size="body-sm" tone="muted" className="mt-4">
              No email app on this device? Write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="link">
                {CONTACT_EMAIL}
              </a>
            </Text>
            <Button asChild size="lg" className="mt-10">
              <Link href="/">Back to home</Link>
            </Button>
          </section>
        </Container>
      </ThreadField>
    </main>
  );
}
