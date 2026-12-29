import { Knot } from "@/components/record/ThreadField";

/** Bar widths, so the page doesn't show five identical blocks. */
const PRIVATE: readonly { label: string; bar: string }[] = [
  { label: "Gross pay", bar: "w-24" },
  { label: "Bank account", bar: "w-44" },
  { label: "PAN", bar: "w-32" },
  { label: "Aadhaar", bar: "w-40" },
  { label: "Home address", bar: "w-52 max-w-[50%]" },
];

/** A payroll record with everything private inked out, because it should be. */
export function RedactedRecord() {
  return (
    <figure>
      <div
        data-thread-box=""
        className="sheet relative p-5 pl-12 sm:p-8 sm:pl-14"
      >
        <Knot className="top-8 left-4 sm:top-10" />
        <p className="text-heading-lg width-heading">Employee record</p>
        <p className="text-body-sm text-fg-muted">Asha Rao</p>
        <dl className="mt-6">
          {PRIVATE.map(({ label, bar }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 border-t py-3.5"
            >
              <dt className="text-body-md shrink-0">{label}</dt>
              <dd className={`bg-fg h-6 ${bar}`}>
                <span className="sr-only">Hidden</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="text-body-sm text-fg-muted mt-4 pl-12 text-right">
        A sample, and still none of your business.
      </figcaption>
    </figure>
  );
}
