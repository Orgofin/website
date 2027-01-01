import { Knot } from "@/components/record/ThreadField";

const ITEMS: readonly { topic: string; note: string }[] = [
  {
    topic: "Neem Street Foods",
    note: "15% off. Don’t change this. Long story.",
  },
  { topic: "Pune warehouse", note: "We tried it in 2025. Ask me why not." },
  { topic: "March bonus", note: "Agreed with R. Menon on the phone." },
];

/** What a company is usually left with when someone goes. */
export function HandoverNote() {
  return (
    <figure>
      <div
        data-thread-box=""
        className="sheet relative p-5 pl-12 sm:p-8 sm:pl-14"
      >
        <Knot className="top-8 left-4 sm:top-10" />
        <p className="text-heading-lg width-heading">Handover note</p>
        <p className="text-body-sm text-fg-muted">
          Asha Rao, last day 31 December 2027
        </p>
        <dl className="mt-6">
          {ITEMS.map((item) => (
            <div key={item.topic} className="border-t py-3">
              <dt className="text-body-sm text-fg-muted">{item.topic}</dt>
              <dd className="text-heading-md width-heading mt-0.5 font-normal">
                {item.note}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="text-body-sm text-fg-muted mt-4 pl-12 text-right">
        A sample. You have probably read one like it.
      </figcaption>
    </figure>
  );
}
