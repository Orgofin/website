import { describe, expect, it } from "vitest";

import { calculatePayroll, type PayrollInput } from "@/lib/payroll/calculate";

const run = (input: Partial<PayrollInput> = {}) =>
  calculatePayroll({
    basic: 30_000,
    total: 60_000,
    pfOnFullWages: true,
    employment: "permanent",
    years: 6,
    months: 0,
    ...input,
  });

describe("wages", () => {
  it("are basic pay when basic is at least half of the total", () => {
    expect(run()).toMatchObject({ wages: 30_000, raisedToHalf: false });
    expect(run({ basic: 40_000 }).wages).toBe(40_000);
  });

  it("rise to half of the total when basic is less", () => {
    expect(run({ basic: 30_000, total: 90_000 })).toMatchObject({
      wages: 45_000,
      raisedToHalf: true,
    });
  });
});

describe("PF", () => {
  it("matches the sample payslip on /hr-payroll", () => {
    expect(run().pf.employee).toBe(3_600);
  });

  it("stops at the ceiling when asked to, and splits the company's share", () => {
    expect(run({ pfOnFullWages: false }).pf).toEqual({
      wages: 25_000,
      employee: 3_000,
      employer: 3_000,
      pension: 2_083,
      employerFund: 917,
    });
  });

  it("caps the pension part even on full wages", () => {
    const { pension, employerFund, employer } = run().pf;
    expect(pension).toBe(2_083);
    expect(pension + employerFund).toBe(employer);
  });

  it("uses real wages below the ceiling either way", () => {
    const low = { basic: 12_000, total: 20_000 };
    expect(run({ ...low, pfOnFullWages: true }).pf).toEqual(
      run({ ...low, pfOnFullWages: false }).pf,
    );
  });
});

describe("ESI", () => {
  it("covers wages up to and including the ceiling", () => {
    expect(run({ basic: 21_000, total: 21_000 }).esi).toEqual({
      covered: true,
      employee: 158, // 157.50, up to the next rupee
      employer: 683, // 682.50
    });
    expect(run({ basic: 21_001, total: 21_001 }).esi.covered).toBe(false);
  });

  it("does not round up a whole number of rupees", () => {
    expect(run({ basic: 20_000, total: 20_000 }).esi).toMatchObject({
      employee: 150,
      employer: 650,
    });
  });
});

describe("gratuity", () => {
  it("is fifteen days of wages for each year", () => {
    expect(run().gratuity).toMatchObject({ eligible: true, amount: 103_846 });
  });

  it("counts more than six months as a year, and exactly six as nothing", () => {
    expect(run({ months: 6 }).gratuity.countedYears).toBe(6);
    expect(run({ months: 7 }).gratuity.countedYears).toBe(7);
  });

  it("needs five years, or one on a fixed term", () => {
    expect(run({ years: 4, months: 11 }).gratuity).toMatchObject({
      eligible: false,
      amount: 0,
    });
    expect(run({ years: 5 }).gratuity.eligible).toBe(true);
    expect(run({ years: 1, employment: "fixed-term" }).gratuity).toMatchObject({
      eligible: true,
      amount: 17_308,
    });
  });

  it("stops at the legal maximum", () => {
    expect(
      run({ basic: 300_000, total: 300_000, years: 30 }).gratuity,
    ).toMatchObject({ capped: true, amount: 2_000_000 });
  });
});
