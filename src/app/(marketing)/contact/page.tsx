import { Container } from "@/components/layout/Container";
import { ThreadField } from "@/components/record/ThreadField";
import { ContactChannels } from "@/components/sections/contact";
import { CTABand } from "@/components/sections/CTABand";
import { PageHero } from "@/components/sections/PageHero";
import { Heading } from "@/components/ui/Heading";
import { createMetadata } from "@/lib/seo/metadata";
import { CONTACT_EMAIL } from "@/lib/site/contact";

export const metadata = createMetadata({
  title: "Contact Orgofin",
  description:
    "Write to the people building Orgofin. One address for product questions, investors, partnerships, press and data requests, answered within one to two business days.",
  path: "/contact",
});

/**
 * Contact. No form and no "request a demo" (both founder decisions,
 * 2026-07-25): there is nothing to demonstrate yet. The reply time is the
 * founders' own commitment (docs/product/copy.md §13).
 */
export default function ContactPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <PageHero
        title="Tell us what you retype."
        lead="We read every message ourselves and reply within one to two business days, including when the honest answer is that we are not ready for you yet."
        footer={
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="link text-heading-lg width-heading break-words"
          >
            {CONTACT_EMAIL}
          </a>
        }
      />

      <ThreadField className="bg-surface" aria-labelledby="channels-title">
        <Container className="flex flex-col gap-10 py-20 md:py-28">
          <Heading id="channels-title">Or start in the right place.</Heading>
          <ContactChannels />
        </Container>
      </ThreadField>

      <CTABand
        source="contact-waitlist"
        title="Not ready to write? Leave an address."
        subtitle="We will write to you instead, when there is something real to try."
      />
    </main>
  );
}
