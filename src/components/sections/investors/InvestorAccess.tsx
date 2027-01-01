import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";
import { Button } from "@/components/ui/Button";

/**
 * Where the projections used to be. Revenue targets and unit economics are not
 * published (founder decision, 2026-12-30; docs/product/copy.md §6), so don't
 * add figures here or anywhere else in the bundle.
 */
export function InvestorAccess() {
  return (
    <ThreadField aria-labelledby="investor-access-title">
      <Container className="flex flex-col items-start gap-8 py-20 md:py-28">
        <SectionHeading
          id="investor-access-title"
          title="Our numbers come with a conversation."
          subtitle="Revenue targets and unit economics are projections for a product still being built, so we don’t publish them. Ask for access and a founder will take you through them."
        />
        <Button asChild>
          <Link href="/investors/data-room">Request investor access</Link>
        </Button>
      </Container>
    </ThreadField>
  );
}
