"use client";

import { useId, useState } from "react";

import { FormField } from "@/components/molecules/FormField";
import { PayLine } from "@/components/record/PayLine";
import { Knot } from "@/components/record/ThreadField";
import { Input } from "@/components/ui/Input";
import {
  calculatePayroll,
  RULES,
  type Employment,
} from "@/lib/payroll/calculate";

const inr = new Intl.NumberFormat("en-IN");
const rupees = (amount: number) => `₹${inr.format(Math.round(amount))}`;
const percent = (rate: number) => `${Number((rate * 100).toFixed(2))}%`;

const MAX_PAY = 1_00_00_000;

/** Whole rupees, with or without commas. `null` if it isn't a number. */
function parseAmount(text: string): number | null {
  const digits = text.replace(/[,\s₹]/g, "");
  return /^\d+$/.test(digits) ? Number(digits) : null;
}

/**
 * One salary in, three papers out (information-architecture.md §3). Everything
 * is worked out in the browser; nothing typed here is sent or stored, and the
 * page says so.
 */
export function PayrollCalculator() {
  const id = useId();
  // Asha's salary from the rest of the site, so the page opens on an answer.
  const [basicText, setBasic] = useState("30,000");
  const [totalText, setTotal] = useState("60,000");
  const [yearsText, setYears] = useState("6");
  const [monthsText, setMonths] = useState("0");
  const [pfOnFullWages, setPfOnFullWages] = useState(true);
  const [employment, setEmployment] = useState<Employment>("permanent");

  const basic = parseAmount(basicText);
  const total = parseAmount(totalText);
  const years = parseAmount(yearsText);
  const months = parseAmount(monthsText);

  const errors = {
    basic:
      basic === null || basic === 0
        ? "Enter basic pay in rupees, like 30,000."
        : total !== null && basic > total
          ? "Basic pay can’t be more than the total."
          : undefined,
    total:
      total === null || total === 0
        ? "Enter total pay in rupees, like 60,000."
        : total > MAX_PAY
          ? "Enter one month’s pay, up to ₹1 crore."
          : undefined,
    years:
      years === null || years > 60 ? "Enter full years, 0 to 60." : undefined,
    months:
      months === null || months > 11 ? "Enter months, 0 to 11." : undefined,
  };
  const ready =
    basic !== null &&
    total !== null &&
    years !== null &&
    months !== null &&
    !Object.values(errors).some(Boolean);

  const result = ready
    ? calculatePayroll({
        basic,
        total,
        years,
        months,
        pfOnFullWages,
        employment,
      })
    : null;

  return (
    <div className="grid grid-cols-1 items-start gap-x-16 gap-y-10 lg:grid-cols-12">
      <form
        aria-label="Salary details"
        onSubmit={(event) => event.preventDefault()}
        data-thread-box=""
        className="sheet relative flex flex-col gap-6 p-5 pl-12 sm:p-8 sm:pl-14 lg:sticky lg:top-24 lg:col-span-5"
      >
        {/* On the right when the answers are beside it, so the thread leaves
            without crossing a label. */}
        <Knot className="top-8 left-4 sm:top-10 lg:right-3 lg:left-auto" />
        <FormField
          label="Basic pay and DA, a month"
          htmlFor={`${id}-basic`}
          error={errors.basic}
        >
          {(control) => (
            <Input
              {...control}
              value={basicText}
              onChange={(event) => setBasic(event.target.value)}
              inputMode="numeric"
              autoComplete="off"
              className="font-mono"
            />
          )}
        </FormField>
        <FormField
          label="Total pay, a month"
          htmlFor={`${id}-total`}
          hint="Basic plus every allowance, before deductions."
          error={errors.total}
        >
          {(control) => (
            <Input
              {...control}
              value={totalText}
              onChange={(event) => setTotal(event.target.value)}
              inputMode="numeric"
              autoComplete="off"
              className="font-mono"
            />
          )}
        </FormField>
        <Choice
          legend="PF is worked out on"
          name={`${id}-pf`}
          value={pfOnFullWages ? "full" : "ceiling"}
          onChange={(value) => setPfOnFullWages(value === "full")}
          options={[
            ["full", "Full wages"],
            ["ceiling", `Up to ${rupees(RULES.pf.ceiling)}`],
          ]}
        />
        <Choice
          legend="Employment"
          name={`${id}-employment`}
          value={employment}
          onChange={setEmployment}
          options={[
            ["permanent", "Permanent"],
            ["fixed-term", "Fixed term"],
          ]}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            label="Years worked"
            htmlFor={`${id}-years`}
            error={errors.years}
          >
            {(control) => (
              <Input
                {...control}
                value={yearsText}
                onChange={(event) => setYears(event.target.value)}
                inputMode="numeric"
                autoComplete="off"
                className="font-mono"
              />
            )}
          </FormField>
          <FormField
            label="And months"
            htmlFor={`${id}-months`}
            error={errors.months}
          >
            {(control) => (
              <Input
                {...control}
                value={monthsText}
                onChange={(event) => setMonths(event.target.value)}
                inputMode="numeric"
                autoComplete="off"
                className="font-mono"
              />
            )}
          </FormField>
        </div>
        <p className="text-body-sm text-fg-muted">
          Worked out on your device. Nothing you type is sent to us.
        </p>
      </form>

      <div className="flex flex-col gap-8 lg:col-span-7">
        <p role="status" className="sr-only">
          {result
            ? `PF from pay ${rupees(result.pf.employee)}. ESI ${
                result.esi.covered
                  ? `from pay ${rupees(result.esi.employee)}`
                  : "does not apply"
              }. Gratuity ${
                result.gratuity.eligible
                  ? rupees(result.gratuity.amount)
                  : "not due yet"
              }.`
            : "Correct the salary details to see the result."}
        </p>
        {result ? (
          <Results
            result={result}
            pfOnFullWages={pfOnFullWages}
            employment={employment}
          />
        ) : (
          <p className="text-body-lg text-fg-muted border-fg border-t-2 pt-6">
            Something in the details needs fixing. The answers come back as soon
            as it is.
          </p>
        )}
      </div>
    </div>
  );
}

function Results({
  result,
  pfOnFullWages,
  employment,
}: {
  result: ReturnType<typeof calculatePayroll>;
  pfOnFullWages: boolean;
  employment: Employment;
}) {
  const { wages, pf, esi, gratuity } = result;
  const wagesFrom = result.raisedToHalf
    ? "Half of total pay, because basic is less than half"
    : "Basic pay, which is at least half of the total";
  const pfBase =
    pf.wages < wages
      ? `the first ${rupees(pf.wages)}`
      : `wages of ${rupees(pf.wages)}`;
  const pensionBase = Math.min(wages, RULES.pf.ceiling);

  return (
    <>
      <Paper
        title="Provident fund"
        note="A month"
        total={rupees(pf.employee + pf.employer)}
        totalLabel="Into PF and pension"
      >
        <PayLine
          label="Wages for PF, ESI and gratuity"
          amount={rupees(wages)}
          from={wagesFrom}
        />
        <PayLine
          first
          label="From the employee’s pay"
          amount={rupees(pf.employee)}
          from={`${percent(RULES.pf.rate)} of ${pfBase}`}
        />
        <PayLine
          label="From the company, to pension"
          amount={rupees(pf.pension)}
          from={`${percent(RULES.pf.pensionRate)} of ${rupees(pensionBase)}${
            wages > pensionBase && pfOnFullWages ? ", the pension limit" : ""
          }`}
        />
        <PayLine
          label="From the company, to PF"
          amount={rupees(pf.employerFund)}
          from={`What is left of the company’s ${percent(RULES.pf.rate)}`}
        />
      </Paper>

      <Paper
        title="ESI"
        note="A month"
        total={esi.covered ? rupees(esi.employee + esi.employer) : "₹0"}
        totalLabel={esi.covered ? "To ESI" : "Doesn’t apply"}
      >
        {esi.covered ? (
          <>
            <PayLine
              label="From the employee’s pay"
              amount={rupees(esi.employee)}
              from={`${percent(RULES.esi.employeeRate)} of ${rupees(wages)}, up to the next rupee`}
            />
            <PayLine
              label="From the company"
              amount={rupees(esi.employer)}
              from={`${percent(RULES.esi.employerRate)} of ${rupees(wages)}, up to the next rupee`}
            />
          </>
        ) : (
          <PayLine
            label="Wages"
            amount={rupees(wages)}
            from={`Above the ESI limit of ${rupees(RULES.esi.ceiling)}`}
          />
        )}
      </Paper>

      <Paper
        title="Gratuity"
        note="If they left today"
        total={rupees(gratuity.amount)}
        totalLabel={gratuity.eligible ? "Paid once, on leaving" : "Not due yet"}
      >
        {gratuity.eligible ? (
          <>
            <PayLine
              label="For each year"
              amount={rupees(
                (wages * RULES.gratuity.days) / RULES.gratuity.workingDays,
              )}
              from={`${RULES.gratuity.days} days of wages, on a ${RULES.gratuity.workingDays}-day month`}
            />
            <PayLine
              label="Years counted"
              amount={gratuity.countedYears}
              from="More than six months counts as a year"
            />
            {gratuity.capped ? (
              <PayLine
                label="Legal maximum"
                amount={rupees(RULES.gratuity.maximum)}
                from="The sum came to more than this"
              />
            ) : null}
          </>
        ) : (
          <PayLine
            label="Service needed"
            amount={
              gratuity.minimumYears === 1
                ? "1 year"
                : `${gratuity.minimumYears} years`
            }
            from={
              employment === "permanent"
                ? "The rule for permanent staff who resign or retire"
                : "The rule for fixed-term staff"
            }
          />
        )}
      </Paper>
    </>
  );
}

function Paper({
  title,
  note,
  total,
  totalLabel,
  children,
}: {
  title: string;
  note: string;
  total: string;
  totalLabel: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={title}
      data-thread-box=""
      className="sheet relative p-5 pl-12 sm:p-8 sm:pl-14"
    >
      <Knot className="top-7 left-4 sm:top-10" />
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-heading-lg width-heading">{title}</h2>
        <p className="text-body-sm text-fg-muted">{note}</p>
      </div>
      <dl className="mt-4">
        {children}
        <div className="border-fg flex flex-wrap items-baseline justify-between gap-x-4 border-t-2 pt-4">
          <dt className="text-heading-md width-heading">{totalLabel}</dt>
          <dd className="text-display-lg width-poster tabular-nums">{total}</dd>
        </div>
      </dl>
    </section>
  );
}

/** Two or three plain radio buttons on one line. */
function Choice<T extends string>({
  legend,
  name,
  value,
  onChange,
  options,
}: {
  legend: string;
  name: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly (readonly [T, string])[];
}) {
  return (
    <fieldset>
      <legend className="text-heading-sm">{legend}</legend>
      <div className="mt-1.5 flex flex-wrap gap-x-6">
        {options.map(([option, label]) => (
          <label
            key={option}
            className="text-body-md flex min-h-11 cursor-pointer items-center gap-2.5"
          >
            <input
              type="radio"
              name={name}
              checked={value === option}
              onChange={() => onChange(option)}
              className="accent-accent size-5"
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
