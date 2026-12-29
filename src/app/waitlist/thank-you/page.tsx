import { type Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { Knot, ThreadField } from "@/components/record/ThreadField";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

// Confirmation page (E11.3.2): reached only after a signup, kept out of the
// primary nav and out of search results.
export const metadata: Metadata = {
  title: "You’re on the list",
  robots: { index: false, follow: false },
};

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
            <Button asChild size="lg" className="mt-8">
              <Link href="/">Back to home</Link>
            </Button>
          </div>
        </Container>
      </ThreadField>
    </main>
  );
}
