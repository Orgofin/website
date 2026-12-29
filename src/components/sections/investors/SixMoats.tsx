import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { ThreadField } from "@/components/record/ThreadField";

/** The six moats from copy.md §6. */
const SIX_MOATS: readonly string[] = [
  "Organisational memory that compounds with every customer.",
  "Data network effects across thousands of Indian SMBs.",
  "India compliance depth competitors won’t easily replicate.",
  "Lock-in earned through value, not contracts.",
  "Agents that learn from every task they execute.",
  "India’s 350,000 Chartered Accountants as a potential distribution channel.",
];

/**
 * The Six Moats — defensibility. Copy verbatim from `docs/product/copy.md` §6.
 */
export function SixMoats() {
  return (
    <ThreadField aria-labelledby="six-moats-title">
      <Container className="flex flex-col gap-8 py-20 md:py-28">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="six-moats-title"
            title={<>Why this gets harder to copy, not easier, over time.</>}
          />
          <ul className="border-fg border-t-2" aria-label="The six moats">
            {SIX_MOATS.map((moat) => (
              <li
                key={moat}
                className="text-heading-lg width-heading border-border border-b py-5"
              >
                {moat}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </ThreadField>
  );
}
