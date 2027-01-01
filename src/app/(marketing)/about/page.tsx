import { Container } from "@/components/layout/Container";
import { ThreadField } from "@/components/record/ThreadField";
import { CTABand } from "@/components/sections/CTABand";
import { FourTools } from "@/components/sections/exhibits/FourTools";
import { PageHero } from "@/components/sections/PageHero";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { createMetadata } from "@/lib/seo/metadata";
import { CONTACT_EMAIL } from "@/lib/site/contact";

export const metadata = createMetadata({
  title: "About: why we are building Orgofin",
  description:
    "Good companies run on five tools that don’t know about each other. Why we are starting with Indian HR and payroll, and how we want to build.",
  path: "/about",
  image: "/og/about.png",
});

/**
 * About, absorbing /careers. Founder names, roles and photographs are pending
 * founder input (information-architecture.md TODO); until they arrive the page
 * says nothing about them rather than showing an empty team block.
 */
export default function AboutPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <PageHero
        title="We kept hearing the same story."
        lead="Tally for the accounts. Zoho for customers. Keka for people. Slack for everything else. Every founder we spoke to had the list, and none of the things on it had met."
      >
        <FourTools />
      </PageHero>

      <ThreadField className="bg-surface" aria-labelledby="why-title">
        <Container className="grid grid-cols-1 gap-x-16 gap-y-8 py-20 md:py-32 lg:grid-cols-12">
          <Heading id="why-title" balance className="lg:col-span-5">
            So people became the connection.
          </Heading>
          <div className="flex flex-col gap-5 lg:col-span-7">
            <Text size="body-lg">
              Someone retypes the offer letter into payroll. Someone remembers
              why that customer gets a discount. Decisions take days because the
              facts live in five places, and when a good employee leaves, years
              of reasons leave too.
            </Text>
            <Text size="body-lg">
              We didn’t think the answer was one more tool. We think a company
              should be able to write something down once and have every
              department know it. That shared memory is what we are designing.
              The products are how you will use it.
            </Text>
          </div>
        </Container>
      </ThreadField>

      <ThreadField aria-labelledby="india-title">
        <Container className="grid grid-cols-1 gap-x-16 gap-y-8 py-20 md:py-32 lg:grid-cols-12">
          <Heading
            id="india-title"
            size="display-xl"
            balance
            className="lg:col-span-7"
          >
            India first, because it is the hard one.
          </Heading>
          <div className="flex flex-col gap-5 lg:col-span-5 lg:pt-3">
            <Text size="body-lg">
              PF, ESI, TDS, GST, the DPDP Act: Indian compliance is specific, it
              changes, and most software leaves it to you. If one record can
              carry a company through that, it can work anywhere.
            </Text>
            <Text size="body-lg" tone="muted">
              After India we plan to take it to the UK, and then the US.
            </Text>
          </div>
        </Container>
      </ThreadField>

      <ThreadField
        id="careers"
        className="bg-surface"
        aria-labelledby="careers-title"
      >
        <Container className="grid grid-cols-1 gap-x-16 gap-y-8 py-20 md:py-28 lg:grid-cols-12">
          <Heading id="careers-title" balance className="lg:col-span-5">
            We are not hiring yet.
          </Heading>
          <div className="lg:col-span-7">
            <Text size="body-lg">
              There are no open roles, and we would rather say so than collect
              CVs we can’t answer. When that changes it will say so here. If you
              like problems where the details matter, write to us anyway:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Working%20at%20Orgofin`}
                className="link"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </Text>
          </div>
        </Container>
      </ThreadField>

      <CTABand source="about-waitlist" />
    </main>
  );
}
