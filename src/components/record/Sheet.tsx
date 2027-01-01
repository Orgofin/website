import type { Run, SheetData, SheetField } from "@/components/record/samples";
import { Knot } from "@/components/record/ThreadField";
import { cn } from "@/lib/utils";

export type SheetProps = React.ComponentProps<"article"> & {
  sheet: SheetData;
  /** Heading level for the title, so the outline never skips one. */
  level?: 2 | 3;
  /** Tie the thread to this sheet. */
  knotted?: boolean;
};

/**
 * One business paper. Each kind is drawn as the document it stands for: a
 * letter reads as prose, a statutory form has a box per character, a payslip is
 * ruled, a ledger has its double red margin line, and the Company Brain is ink,
 * because it is the memory rather than another form.
 *
 * Everything is real text. Values the current event changed are in thread blue.
 */
export function Sheet({
  sheet,
  level = 3,
  knotted = true,
  className,
  ...rest
}: SheetProps) {
  const { kind, title, reference, body, fields } = sheet;
  const Title = level === 2 ? "h2" : "h3";
  return (
    <article
      data-thread-box=""
      className={cn(
        "relative py-3 pr-4",
        kind === "brain" ? "field-ink border-fg border" : "sheet",
        knotted ? "pl-9" : "pl-4",
        className,
      )}
      {...rest}
    >
      {knotted ? <Knot className="top-[1.125rem] left-3" /> : null}
      <div className="flex items-baseline justify-between gap-4">
        <Title className="text-heading-sm width-heading">{title}</Title>
        {reference ? (
          <p className="text-micro text-fg-muted">{reference}</p>
        ) : null}
      </div>
      {body ? (
        <p className="text-body-md mt-1 leading-snug">
          {body.map((run, i) => (
            <RunText key={i} run={run} />
          ))}
        </p>
      ) : null}
      {fields ? (
        <dl
          className={cn(
            "mt-1.5",
            kind === "payslip" &&
              "divide-border border-border divide-y border-y",
            kind === "ledger" && "ledger-rule",
            kind === "form" && "flex flex-col gap-1.5",
          )}
        >
          {fields.map((field) => (
            <FieldRow key={field.label} field={field} />
          ))}
        </dl>
      ) : null}
    </article>
  );
}

function RunText({ run }: { run: Run }) {
  if (typeof run === "string") return run;
  return <span className="text-accent font-medium">{run.mark}</span>;
}

function FieldRow({ field }: { field: SheetField }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <dt className="text-body-sm text-fg-muted">{field.label}</dt>
      <dd
        className={cn(
          "text-mono-sm text-right font-mono tabular-nums",
          field.changed ? "text-accent font-medium" : "text-fg",
        )}
      >
        {field.boxed ? <Boxed value={field.value} /> : field.value}
      </dd>
    </div>
  );
}

/** One character per box. Read out as a single value. */
export function Boxed({ value }: { value: string }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="flex">
        {[...value].map((char, i) => (
          <span
            key={i}
            className={cn(
              "flex h-6 w-[1.15rem] items-center justify-center",
              char !== " " && "border-border-strong -ml-px border",
            )}
          >
            {char}
          </span>
        ))}
      </span>
    </>
  );
}
