"use client";

import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/layout/Container";
import type { SheetData } from "@/components/record/samples";
import { Sheet } from "@/components/record/Sheet";
import { ThreadField } from "@/components/record/ThreadField";
import { Heading } from "@/components/ui/Heading";
import { StatusMark } from "@/components/ui/StatusMark";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";

type Part = string | { phrase: string; source: number };

/** The papers the answer is made from. */
const SOURCES: readonly SheetData[] = [
  {
    kind: "letter",
    title: "Offer letter",
    reference: "Signed",
    body: [
      "Dear ",
      { mark: "Asha Rao" },
      ", you join us on ",
      { mark: "1 March 2027" },
      " at ₹60,000 a month.",
    ],
  },
  {
    kind: "form",
    title: "Approval",
    reference: "1 March, 9:12",
    fields: [
      { label: "Approved", value: "R MENON", boxed: true, changed: true },
    ],
  },
  {
    kind: "payslip",
    title: "Payroll",
    reference: "March",
    fields: [
      { label: "Gross pay", value: "₹60,000", changed: true },
      { label: "Basic", value: "₹30,000" },
    ],
  },
  {
    kind: "ledger",
    title: "Books",
    reference: "March",
    fields: [{ label: "PF, employer share", value: "₹3,600", changed: true }],
  },
];

const ANSWER: readonly Part[] = [
  "It rose by ₹63,600 because ",
  { phrase: "Asha Rao joined on 1 March", source: 0 },
  ". ",
  { phrase: "R. Menon approved", source: 1 },
  " her pay of ",
  { phrase: "₹60,000 a month", source: 2 },
  ", and the company adds ",
  { phrase: "₹3,600 for provident fund", source: 3 },
  ".",
];

export type AskWhyProps = {
  /** Link on to the Company Brain page. Off when already there. */
  withLink?: boolean;
};

/**
 * The Company Brain in one example: a question, an answer, and the paper behind
 * each part of it. Choosing a phrase ties the thread to its source.
 */
export function AskWhy({ withLink = false }: AskWhyProps) {
  const [source, setSource] = useState(0);

  return (
    <ThreadField
      // Re-route when the chosen paper changes.
      routeKey={source}
      className="field-ink"
      aria-labelledby="ask-title"
    >
      <Container className="grid grid-cols-1 gap-x-16 gap-y-14 py-20 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Heading id="ask-title" size="display-xl" balance>
            Ask why, and it can tell you.
          </Heading>
          <Text size="body-lg" tone="muted" className="mt-6 max-w-[36rem]">
            The Company Brain is the shared memory under every record: who
            changed what, when, and why. It answers with its sources, so you can
            check it.
          </Text>

          <p className="text-heading-lg width-heading text-fg-muted mt-14 lg:mt-24">
            Why did payroll go up in March?
          </p>
          <p className="text-heading-lg lg:text-display-lg width-heading mt-4 leading-[1.3] font-normal lg:leading-[1.16]">
            {ANSWER.map((part, i) =>
              typeof part === "string" ? (
                <span key={i}>{part}</span>
              ) : (
                <button
                  key={i}
                  type="button"
                  aria-pressed={part.source === source}
                  aria-controls="ask-source"
                  onClick={() => setSource(part.source)}
                  className={cn(
                    "decoration-thread inline cursor-pointer text-left underline decoration-[3px] underline-offset-[0.16em] transition-colors",
                    part.source === source
                      ? "bg-accent text-page decoration-transparent"
                      : "hover:text-accent",
                  )}
                >
                  {part.phrase}
                </button>
              ),
            )}
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            <StatusMark status="building">In design. Sample data.</StatusMark>
            {withLink ? (
              <Link href="/company-brain" className="link">
                How the Company Brain is meant to work
              </Link>
            ) : null}
          </div>
        </div>

        <div id="ask-source" className="lg:col-span-5 lg:self-end">
          <p className="text-body-sm text-fg-muted mb-4 pl-9">
            Choose a phrase to see the paper it came from.
          </p>
          {/* The chosen paper steps left, onto the thread; the rest stand
              clear of it. */}
          <ul className="flex flex-col gap-5">
            {SOURCES.map((sheet, i) => (
              <li
                key={sheet.title}
                className={cn(
                  "transition-[margin] duration-[var(--motion-base)]",
                  i !== source && "ml-9 max-lg:hidden",
                )}
              >
                <Sheet sheet={sheet} knotted={i === source} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </ThreadField>
  );
}
