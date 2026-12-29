import { Knot } from "@/components/record/ThreadField";
import { StatusMark } from "@/components/ui/StatusMark";
import { cn } from "@/lib/utils";

type Line = { label: string; amount: string; from: string };

const EARNINGS: readonly Line[] = [
  {
    label: "Basic",
    amount: "30,000",
    from: "Half of gross, from her offer letter",
  },
  { label: "House rent allowance", amount: "15,000", from: "Half of basic" },
  {
    label: "Special allowance",
    amount: "15,000",
    from: "What is left of ₹60,000",
  },
];

const DEDUCTIONS: readonly Line[] = [
  {
    label: "Provident fund",
    amount: "3,600",
    from: "12% of basic, on her Form 11",
  },
  {
    label: "Professional tax",
    amount: "200",
    from: "Set by the state she works in",
  },
];

/** A payslip where every figure says where it came from. */
export function Payslip() {
  return (
    <figure>
      <div
        data-thread-box=""
        className="sheet relative p-5 pl-12 sm:p-8 sm:pl-14"
      >
        <Knot className="top-8 left-4 sm:top-10" />
        <figcaption className="flex items-start justify-between gap-6">
          <span>
            <span className="text-heading-lg width-heading block">
              Asha Rao
            </span>
            <span className="text-body-sm text-fg-muted">
              Joined 1 March 2027
            </span>
          </span>
          <span className="text-right">
            <span className="text-heading-lg width-heading block">March</span>
            <span className="text-body-sm text-fg-muted">Sample payslip</span>
          </span>
        </figcaption>
        <dl className="mt-6">
          {EARNINGS.map((line) => (
            <PayLine key={line.label} line={line} />
          ))}
          {DEDUCTIONS.map((line, i) => (
            <PayLine key={line.label} line={line} deducted first={i === 0} />
          ))}
          <div className="border-fg mt-3 flex items-baseline justify-between gap-4 border-t-2 pt-4">
            <dt className="text-heading-lg width-heading">Paid to her bank</dt>
            <dd className="text-display-lg width-poster tabular-nums">
              ₹56,200
            </dd>
          </div>
        </dl>
      </div>
      <div className="mt-4 flex justify-end">
        <StatusMark status="building" />
      </div>
    </figure>
  );
}

function PayLine({
  line,
  deducted = false,
  first = false,
}: {
  line: Line;
  deducted?: boolean;
  first?: boolean;
}) {
  return (
    <div
      className={cn(
        "border-border flex items-baseline justify-between gap-4 border-t py-2.5",
        first && "border-fg",
      )}
    >
      <dt>
        <span className="text-body-md block">{line.label}</span>
        <span className="text-body-sm text-accent block">{line.from}</span>
      </dt>
      <dd className="text-mono-md font-mono tabular-nums">
        {deducted ? "−" : ""}
        {line.amount}
      </dd>
    </div>
  );
}
