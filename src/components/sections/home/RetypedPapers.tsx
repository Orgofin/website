import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { Boxed } from "@/components/record/Sheet";
import { ThreadField } from "@/components/record/ThreadField";
import { cn } from "@/lib/utils";

/**
 * The problem, shown rather than argued: one person on six papers that don't
 * know about each other, each in its own system's handwriting. Two are wrong.
 * The thread is cut for the length of the section.
 */
export function RetypedPapers() {
  return (
    <ThreadField cut className="bg-surface" aria-labelledby="retyped-title">
      <Container className="pt-20 pb-24 md:pt-32 md:pb-36">
        <SectionHeading
          id="retyped-title"
          title="Today, you tell it six times."
          size="display-xl"
          subtitle="Same person, typed again for every system. One spells her name wrong. One reads 01/03 as the third of January, so her first payslip is wrong too."
        />
        <ul className="mt-12 grid grid-cols-6 lg:mt-20 lg:grid-cols-12">
          <Paper
            name="Offer letter"
            className="col-span-6 -rotate-2 sm:col-span-4 lg:col-span-5 lg:col-start-1 lg:row-start-1"
          >
            <p className="text-heading-lg width-heading font-normal">
              Dear Asha Rao, we are happy to offer you a place with us from
              1&nbsp;March&nbsp;2027.
            </p>
            <p className="text-body-sm text-fg-muted mt-8 border-t pt-1">
              Signed, R. Menon
            </p>
          </Paper>

          <Paper
            name="PF form"
            className="z-[1] col-span-5 col-start-2 -mt-4 rotate-[2.5deg] sm:col-span-3 sm:col-start-4 lg:col-span-4 lg:col-start-5 lg:row-start-1 lg:mt-24"
          >
            <Labelled label="Member">
              <Circled>
                <Boxed value="AASHA RAO" />
              </Circled>
            </Labelled>
            <Labelled label="Joined">
              <Boxed value="01032027" />
            </Labelled>
          </Paper>

          <Paper
            name="Payroll sheet"
            className="z-[2] col-span-6 -mt-3 -rotate-1 overflow-hidden px-0 pb-0 sm:col-span-4 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:-mt-10 lg:self-start"
          >
            <table className="text-mono-sm w-full border-collapse font-mono">
              <thead className="bg-surface text-fg-muted">
                <tr>
                  {["", "A", "B", "C"].map((column) => (
                    <th
                      key={column || "row"}
                      scope="col"
                      className="border px-2 py-1 font-normal"
                    >
                      {column || <span className="sr-only">Row</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <SheetRow n={1} cells={["Name", "Start", "Gross"]} />
                <SheetRow
                  n={2}
                  cells={[
                    "Asha Rao",
                    <Circled key="date">03-Jan-27</Circled>,
                    "60,000",
                  ]}
                />
                <SheetRow n={3} cells={["", "", ""]} />
                <SheetRow n={4} cells={["", "", ""]} />
              </tbody>
            </table>
          </Paper>

          <Paper
            name="Books"
            className="z-[2] col-span-5 col-start-2 -mt-2 rotate-2 sm:col-span-3 sm:col-start-4 sm:-mt-8 lg:col-span-4 lg:col-start-2 lg:row-start-2 lg:-mt-6"
          >
            <div className="ledger-rule text-mono-sm flex justify-between gap-6 border-y py-3 font-mono">
              <span>Salary: Rao, A.</span>
              <span>60,000</span>
            </div>
            <div className="ledger-rule h-8 border-b" />
          </Paper>

          <Paper
            name="Laptop list"
            className="z-[3] col-span-4 -mt-3 -rotate-3 sm:col-span-3 lg:col-span-3 lg:col-start-6 lg:row-start-2 lg:mt-2"
          >
            <ol className="text-heading-md width-heading font-normal">
              <li className="text-fg-subtle line-through">Spare, no charger</li>
              <li className="mt-1">Asha (new?) for Mon</li>
            </ol>
          </Paper>

          <Paper
            name="Org chart"
            className="z-[1] col-span-5 col-start-2 -mt-3 rotate-1 sm:col-span-3 sm:col-start-4 lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:-mt-16"
          >
            <div className="flex flex-col items-center">
              <span className="border-fg border px-4 py-1.5">R. Menon</span>
              <span aria-hidden="true" className="bg-fg h-6 w-px" />
              <span className="border-fg border border-dashed px-4 py-1.5">
                To be confirmed
              </span>
            </div>
          </Paper>
        </ul>
      </Container>
    </ThreadField>
  );
}

function Paper({
  name,
  className,
  children,
}: {
  name: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <li className={cn("sheet relative self-start px-5 pt-3 pb-5", className)}>
      <p
        className={cn(
          "text-body-sm text-fg-muted mb-3",
          className?.includes("px-0") && "px-5",
        )}
      >
        {name}
      </p>
      {children}
    </li>
  );
}

function Labelled({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-3">
      <p className="text-micro text-fg-muted mb-1">{label}</p>
      <div className="text-mono-sm font-mono">{children}</div>
    </div>
  );
}

function SheetRow({
  n,
  cells,
}: {
  n: number;
  cells: readonly React.ReactNode[];
}) {
  return (
    <tr>
      <th
        scope="row"
        className="bg-surface text-fg-muted w-8 border py-2 text-center font-normal"
      >
        {n}
      </th>
      {cells.map((cell, i) => (
        <td key={i} className="border px-3 py-2">
          {cell}
        </td>
      ))}
    </tr>
  );
}

/** A pen circle round a mistake. */
function Circled({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <span className="sr-only"> (wrong)</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] overflow-visible"
      >
        <path
          d="M150 6C96-3 22 4 8 27c-12 21 52 31 104 28 50-3 88-16 82-34C188 5 120-1 62 9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
