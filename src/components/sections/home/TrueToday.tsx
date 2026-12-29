import { Container } from "@/components/layout/Container";
import { ThreadField } from "@/components/record/ThreadField";
import { Heading } from "@/components/ui/Heading";
import { DATA_RETENTION_MONTHS } from "@/lib/legal/constants";

const TRUE_TODAY: readonly string[] = [
  "HR and payroll are in development.",
  "Early access is open, and it costs nothing to join.",
  `This site keeps your email for ${DATA_RETENTION_MONTHS} months, then deletes it.`,
];

const NOT_YET: readonly string[] = [
  "You can’t buy or try the product.",
  "The Company Brain is a design, not a release.",
  "CRM and everything after it is a plan.",
];

/** Candour as a section. No founder details here until the founders supply them. */
export function TrueToday() {
  return (
    <ThreadField aria-labelledby="true-title">
      <Container className="grid grid-cols-1 gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-12">
        <Heading id="true-title" balance className="lg:col-span-4">
          What is true today.
        </Heading>
        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          <Claims title="True" items={TRUE_TODAY} />
          <Claims title="Not yet" items={NOT_YET} muted />
        </div>
      </Container>
    </ThreadField>
  );
}

function Claims({
  title,
  items,
  muted = false,
}: {
  title: string;
  items: readonly string[];
  muted?: boolean;
}) {
  return (
    <div>
      <h3 className="text-body-md text-fg-muted">{title}</h3>
      <ul className="mt-3">
        {items.map((item) => (
          <li
            key={item}
            className={
              muted
                ? "text-heading-lg width-heading border-border-strong text-fg-muted border-t border-dashed py-5"
                : "text-heading-lg width-heading border-fg border-t-2 py-5"
            }
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
