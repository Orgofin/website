import { cn } from "@/lib/utils";

export type RuledItem = {
  term: React.ReactNode;
  detail: React.ReactNode;
  /** Short right-hand note, e.g. a release or a status. */
  note?: React.ReactNode;
};

/**
 * Term, explanation, note, on ruled lines. The site's default for any list of
 * things with descriptions, where a card grid would otherwise appear.
 */
export function RuledList({
  items,
  className,
}: {
  items: readonly RuledItem[];
  className?: string;
}) {
  return (
    <dl className={cn("border-fg border-t-2", className)}>
      {items.map((item, i) => (
        <div
          key={i}
          className="border-border grid gap-x-8 gap-y-1 border-b py-5 md:grid-cols-12 md:py-6"
        >
          <dt className="text-heading-lg width-heading md:col-span-4">
            {item.term}
          </dt>
          <dd
            className={cn(
              "text-body-lg text-fg-muted",
              item.note ? "md:col-span-6" : "md:col-span-8",
            )}
          >
            {item.detail}
          </dd>
          {item.note ? (
            <dd className="text-body-sm text-fg-muted md:col-span-2 md:pt-1.5 md:text-right">
              {item.note}
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
