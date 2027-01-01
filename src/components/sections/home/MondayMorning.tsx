"use client";

import { useState } from "react";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { Knot, ThreadField } from "@/components/record/ThreadField";
import { Button } from "@/components/ui/Button";
import { StatusMark } from "@/components/ui/StatusMark";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";

type Step = { time: string; title: string; detail: string };

const BEFORE: readonly Step[] = [
  {
    time: "9:00",
    title: "Asha’s first day begins.",
    detail: "Her signed offer letter already has her name, date and pay.",
  },
  {
    time: "9:01",
    title: "Her employee record opens.",
    detail: "Filled in from the letter, not typed again.",
  },
  {
    time: "9:01",
    title: "Her PF declaration is drafted.",
    detail: "Form 11, with the same name and the same date.",
  },
];

const AFTER: readonly Step[] = [
  {
    time: "9:12",
    title: "March payroll includes her.",
    detail: "₹60,000 gross, ₹3,600 to PF.",
  },
  {
    time: "9:12",
    title: "The books expect her salary.",
    detail: "Finance sees the cost before payday, not after.",
  },
  {
    time: "9:13",
    title: "Her laptop is signed out to her.",
    detail: "The people list and the laptop list finally agree.",
  },
];

/** Each step starts a little further right: cause, then effect. */
const INDENT = [
  "lg:ml-0",
  "lg:ml-[6%]",
  "lg:ml-[12%]",
  "lg:ml-[18%]",
  "lg:ml-[24%]",
  "lg:ml-[30%]",
  "lg:ml-[36%]",
] as const;

/**
 * How work is designed to move: by itself, until it needs a person. The thread
 * stops at the approval and stays there until the visitor gives it.
 */
export function MondayMorning() {
  const [approved, setApproved] = useState(false);

  return (
    <ThreadField
      holdAt={approved ? undefined : BEFORE.length}
      aria-labelledby="monday-title"
    >
      <Container className="py-20 md:py-32">
        <SectionHeading
          id="monday-title"
          title="Asha joins on Monday."
          subtitle="Here is the morning we are designing for. The typing does itself. The decision about money waits for a person, and this time that is you."
        />
        <ol className="mt-14 flex flex-col gap-y-10 lg:mt-20">
          {BEFORE.map((step, i) => (
            <StepRow key={step.title} step={step} className={INDENT[i]} />
          ))}

          <li
            data-thread-box=""
            className={cn(
              "field-ink relative py-6 pr-5 pl-12 sm:pr-8 lg:w-[38rem]",
              INDENT[3],
            )}
          >
            <Knot className="top-8 left-4" />
            <h3 className="text-heading-lg width-heading">
              {approved
                ? "Approved. Carry on."
                : "Pay Asha ₹60,000 a month from March?"}
            </h3>
            <Text tone="muted" className="mt-2">
              {approved
                ? "Recorded with your name, the time and the reason."
                : "Nothing below this line happens until someone says yes."}
            </Text>
            <Button
              className="mt-5"
              variant={approved ? "secondary" : "primary"}
              onClick={() => setApproved((value) => !value)}
            >
              {approved ? "Take it back" : "Approve"}
            </Button>
          </li>

          {AFTER.map((step, i) => (
            <StepRow
              key={step.title}
              step={step}
              waiting={!approved}
              className={INDENT[i + 4]}
            />
          ))}
        </ol>
        <p role="status" className="sr-only">
          {approved ? "Approved. The last three steps have happened." : ""}
        </p>
        <StatusMark status="building" className="mt-12 pl-12 lg:pl-0" />
      </Container>
    </ThreadField>
  );
}

function StepRow({
  step,
  waiting = false,
  className,
}: {
  step: Step;
  waiting?: boolean;
  className?: string;
}) {
  return (
    <li
      data-thread-box=""
      className={cn(
        "relative grid gap-x-6 pl-12 sm:grid-cols-[10rem_1fr]",
        className,
      )}
    >
      <Knot className="top-3 left-4 md:top-5" />
      <p
        className={cn(
          "text-display-lg width-poster leading-none tabular-nums transition-colors duration-[var(--motion-base)]",
          waiting ? "text-fg-subtle" : "text-accent",
        )}
      >
        {waiting ? "Waiting" : step.time}
      </p>
      <div className="max-w-[30rem]">
        <h3
          className={cn(
            "text-heading-lg width-heading transition-colors duration-[var(--motion-base)]",
            waiting && "text-fg-subtle",
          )}
        >
          {step.title}
        </h3>
        <Text tone={waiting ? "subtle" : "muted"} className="mt-1">
          {step.detail}
        </Text>
      </div>
    </li>
  );
}
