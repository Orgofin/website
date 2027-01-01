import { cn } from "@/lib/utils";

export type PayLineProps = {
  label: React.ReactNode;
  amount: React.ReactNode;
  /** Where the figure came from. The point of the line. */
  from: React.ReactNode;
  /** Heavier rule above, to start a group. */
  first?: boolean;
};

/** One figure on a pay document, with its reason under it. Goes in a `<dl>`. */
export function PayLine({ label, amount, from, first = false }: PayLineProps) {
  return (
    <div
      className={cn(
        "border-border flex items-baseline justify-between gap-4 border-t py-2.5",
        first && "border-fg",
      )}
    >
      <dt>
        <span className="text-body-md block">{label}</span>
        <span className="text-body-sm text-accent block">{from}</span>
      </dt>
      <dd className="text-mono-md font-mono tabular-nums">{amount}</dd>
    </div>
  );
}
