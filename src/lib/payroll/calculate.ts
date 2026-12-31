/**
 * PF, ESI and gratuity for one person, for /payroll-calculator.
 *
 * Every number the law sets is in RULES, with the date it was last read. The
 * sources, and what could only be confirmed second-hand, are in
 * docs/product/payroll-rules.md. Change them there and here together.
 */
export const RULES = {
  asOf: "31 December 2026",
  /** Wages can't be less than this share of total pay. */
  minimumWageShare: 0.5,
  pf: { ceiling: 25_000, rate: 0.12, pensionRate: 0.0833 },
  esi: { ceiling: 21_000, employeeRate: 0.0075, employerRate: 0.0325 },
  gratuity: {
    days: 15,
    workingDays: 26,
    maximum: 20_00_000,
    minimumYears: { permanent: 5, "fixed-term": 1 },
  },
} as const;

export type Employment = keyof typeof RULES.gratuity.minimumYears;

export type PayrollInput = {
  /** Basic pay and dearness allowance, a month. */
  basic: number;
  /** Everything paid in a month, including basic. */
  total: number;
  /** Work PF out on full wages, or only up to the ceiling. */
  pfOnFullWages: boolean;
  employment: Employment;
  years: number;
  /** 0 to 11, on top of the full years. */
  months: number;
};

/** To the paisa first, so a figure like 157.50000000000003 can't round up. */
const paise = (amount: number) => Math.round(amount * 100) / 100;
const nearest = (amount: number) => Math.round(paise(amount));
const roundUp = (amount: number) => Math.ceil(paise(amount));

export function calculatePayroll(input: PayrollInput) {
  const { pf, esi, gratuity } = RULES;

  // Allowances above half of total pay are added back to wages, which comes to
  // the same thing as "basic, or half the total if that is more".
  const floor = input.total * RULES.minimumWageShare;
  const wages = Math.max(input.basic, floor);

  const capped = Math.min(wages, pf.ceiling);
  const pfWages = input.pfOnFullWages ? wages : capped;
  const contribution = nearest(pfWages * pf.rate);
  const pension = nearest(capped * pf.pensionRate);

  const covered = wages <= esi.ceiling;

  const minimumYears = gratuity.minimumYears[input.employment];
  // More than six months counts as a year. Exactly six does not.
  const countedYears = input.years + (input.months > 6 ? 1 : 0);
  const earned = nearest(
    ((wages * gratuity.days) / gratuity.workingDays) * countedYears,
  );
  const eligible = input.years >= minimumYears;

  return {
    wages,
    raisedToHalf: floor > input.basic,
    pf: {
      wages: pfWages,
      employee: contribution,
      employer: contribution,
      pension,
      employerFund: contribution - pension,
    },
    esi: {
      covered,
      employee: covered ? roundUp(wages * esi.employeeRate) : 0,
      employer: covered ? roundUp(wages * esi.employerRate) : 0,
    },
    gratuity: {
      eligible,
      minimumYears,
      countedYears,
      capped: eligible && earned > gratuity.maximum,
      amount: eligible ? Math.min(earned, gratuity.maximum) : 0,
    },
  };
}
