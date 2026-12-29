import { Knot } from "@/components/record/ThreadField";
import { Heading, type HeadingLevel } from "@/components/ui/Heading";
import { StatusMark } from "@/components/ui/StatusMark";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";

const MESSAGES: readonly { from: "them" | "us"; text: string }[] = [
  { from: "them", text: "Can we get 40 more units by Friday?" },
  { from: "us", text: "Yes. Same rate as your March order?" },
  { from: "them", text: "Perfect. Send the invoice." },
];

/**
 * CRM leads alongside HR (founder decision, 2026-12-29) but is not being built
 * yet, so it says "planned" and its edges are dashed. The three things it
 * claims are the three the product notes describe: WhatsApp first, aware of
 * billing, and following up on quiet deals.
 */
export function CrmNext({ level = 2 }: { level?: HeadingLevel }) {
  return (
    <div className="grid grid-cols-1 items-center gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <Heading level={level} size="display-xl" balance>
          Then the people who pay you.
        </Heading>
        <Text size="body-lg" className="mt-6 max-w-[34rem]">
          Our CRM comes next. It is planned around WhatsApp, because that is
          where Indian business already talks. It will know what each customer
          has been billed, and it will notice when a deal goes quiet.
        </Text>
        <Text size="body-lg" tone="muted" className="mt-4 max-w-[34rem]">
          It shares one memory with HR. So when a salesperson leaves, the
          customer’s history doesn’t.
        </Text>
        <StatusMark status="planned" className="mt-7" />
      </div>

      <figure
        data-thread-box=""
        className="border-border-strong bg-page relative border-2 border-dashed p-5 pl-12 sm:p-8 sm:pl-14 lg:col-span-6"
      >
        <Knot className="top-7 left-4 sm:top-9" />
        <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4">
          <span className="text-heading-lg width-heading">
            Neem Street Foods
          </span>
          <span className="text-body-sm text-fg-muted">Sample customer</span>
        </figcaption>
        <ul className="mt-5 flex flex-col gap-2">
          {MESSAGES.map((message) => (
            <li
              key={message.text}
              className={cn(
                "text-body-md w-fit max-w-[85%] px-3.5 py-2",
                message.from === "us"
                  ? "bg-fg text-page self-end"
                  : "border-border-strong bg-page self-start border",
              )}
            >
              <span className="sr-only">
                {message.from === "us" ? "You: " : "Customer: "}
              </span>
              {message.text}
            </li>
          ))}
        </ul>
        <dl className="border-border divide-border mt-6 divide-y border-y">
          {[
            ["Last invoice", "₹4,80,000, paid"],
            ["Looked after by", "Asha Rao"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2">
              <dt className="text-body-sm text-fg-muted">{label}</dt>
              <dd className="text-mono-md text-right font-mono">{value}</dd>
            </div>
          ))}
        </dl>
      </figure>
    </div>
  );
}
