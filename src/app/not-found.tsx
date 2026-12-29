import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { ThreadField } from "@/components/record/ThreadField";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

/** The thread is cut, because nothing here is connected to anything. */
export default function NotFound() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <ThreadField cut className="flex flex-1 items-center">
        <Container className="flex flex-col items-start gap-6 py-24">
          <Link href="/" aria-label="Orgofin home">
            <Logo />
          </Link>
          <Heading level={1} size="display-2xl" balance className="mt-6">
            We have no record of that page.
          </Heading>
          <Text size="body-lg" className="max-w-[32rem]">
            It may have moved, or the address has a typo. Someone probably
            retyped it.
          </Text>
          <Button asChild size="lg" className="mt-2">
            <Link href="/">Back to home</Link>
          </Button>
        </Container>
      </ThreadField>
    </main>
  );
}
