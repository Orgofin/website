import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";

/** The timing argument from copy.md §6 (Why Now), one force per beat. */
const FORCES: readonly string[] = [
  "AI has crossed the threshold for reliable multi-step business automation.",
  "India’s GST, DPDP, and e-invoicing mandates are forcing 60M+ SMEs to replace legacy tools.",

  "Foundation models made context-aware agents affordable for the first time.",
  "No India-born company has attempted this since Zoho.",
];

/**
 * Why Now — the investor-facing timing argument. Copy verbatim from
 * `docs/product/copy.md` §6, one force per line.
 */
export function WhyNowArgument() {
  return (
    <ThreadField className="bg-surface" aria-labelledby="why-now-title">
      <Container className="flex flex-col gap-8 py-20 md:py-28">
        <SectionHeading
          id="why-now-title"
          title={
            <>The timing isn&rsquo;t a slide. It&rsquo;s the whole argument.</>
          }
        />

        <ul className="border-fg border-t-2" aria-label="Why now">
          {FORCES.map((force) => (
            <li
              key={force}
              className="text-heading-lg width-heading border-border border-b py-5"
            >
              {force}
            </li>
          ))}
        </ul>
      </Container>
    </ThreadField>
  );
}
