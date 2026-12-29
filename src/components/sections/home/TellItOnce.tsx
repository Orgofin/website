"use client";

import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/layout/Container";
import { COMPANY_EVENTS } from "@/components/record/samples";
import { Sheet } from "@/components/record/Sheet";
import { ThreadField } from "@/components/record/ThreadField";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { StatusMark } from "@/components/ui/StatusMark";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";

/** Where each sheet sits in the 12-column cascade. */
const PLACEMENT = [
  "col-span-11 sm:col-span-8 sm:col-start-1",
  "col-span-11 col-start-2 sm:col-span-8 sm:col-start-5",
  "col-span-11 sm:col-span-7 sm:col-start-2",
  "col-span-11 col-start-2 sm:col-span-7 sm:col-start-6",
  "col-span-11 sm:col-span-9 sm:col-start-1",
] as const;

/**
 * The opening, and the whole pitch: choose something that happens in a company
 * and watch one thread carry it through every paper that depends on it.
 *
 * The first event is server-rendered and nothing is hidden until hydration, so
 * the page reads the same without JavaScript.
 */
export function TellItOnce() {
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const event = COMPANY_EVENTS[index] ?? COMPANY_EVENTS[0];
  if (!event) return null;

  return (
    <ThreadField
      enter="start"
      exit="margin"
      drawKey={event.id}
      aria-labelledby="home-title"
    >
      <Container className="grid grid-cols-1 gap-x-12 gap-y-10 pt-8 pb-20 md:pt-12 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-5">
          <Heading id="home-title" level={1} size="display-2xl">
            Tell your company once.
          </Heading>
          <Text size="body-lg" className="mt-6 max-w-[27rem]">
            Orgofin is building connected software for Indian companies,
            starting with HR and payroll, then CRM. Change one thing, and every
            record that depends on it follows.
          </Text>

          <fieldset className="mt-7">
            <legend className="text-body-sm text-fg-muted mb-3">
              Try it. What just happened?
            </legend>
            <div className="flex max-w-[27rem] flex-wrap gap-2">
              {COMPANY_EVENTS.map((option, i) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => {
                    setTouched(true);
                    setIndex(i);
                  }}
                  className={cn(
                    "text-body-md border-fg min-h-12 border px-4 py-2 font-medium transition-colors",
                    i === index
                      ? "bg-accent border-accent text-page"
                      : "bg-page hover:bg-surface",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          {/* On a phone the header already offers this, and the papers have to
              sit right under the buttons that change them. */}
          <Button asChild size="lg" className="mt-8 max-lg:hidden">
            <Link href="#waitlist">Get early access</Link>
          </Button>
        </div>

        <div className="lg:col-span-7">
          <p className="sr-only" role="status">
            {touched
              ? `${event.label}: ${event.sheets.length} records follow.`
              : ""}
          </p>
          <div
            key={event.id}
            className="grid grid-cols-12 content-start gap-y-5"
          >
            {event.sheets.map((sheet, i) => (
              <Sheet
                key={sheet.title}
                sheet={sheet}
                level={2}
                className={cn(PLACEMENT[i], touched && "animate-sheet-in")}
                style={touched ? { animationDelay: `${i * 190}ms` } : undefined}
              />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 pl-9 sm:justify-end sm:pl-0">
            <span className="text-body-sm text-fg-muted">Sample data.</span>
            <StatusMark status="building" subject="HR and payroll" />
            {event.includesPlanned ? (
              <StatusMark status="planned" subject="CRM and books" />
            ) : null}
          </div>
        </div>
      </Container>
    </ThreadField>
  );
}
