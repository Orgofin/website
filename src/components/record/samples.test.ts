import { describe, expect, it } from "vitest";

import { COMPANY_EVENTS } from "@/components/record/samples";

const rupees = (value: string) => Number(value.replace(/[^\d]/g, ""));

/** The records are invented; their arithmetic must not be wrong. A payroll
 *  company whose sample payslip doesn't add up has lost the argument. */
describe("sample records", () => {
  const field = (event: string, sheet: string, label: RegExp) =>
    COMPANY_EVENTS.find((e) => e.id === event)
      ?.sheets.find((s) => s.title === sheet)
      ?.fields?.find((f) => label.test(f.label))?.value ?? "";

  it.each([
    ["joins", 60_000],
    ["raise", 66_000],
  ])("%s: basic is half of gross and PF is 12%% of basic", (id, gross) => {
    const basic = rupees(field(id, "Payroll", /^Basic/));
    expect(rupees(field(id, "Books", /^Salaries/))).toBe(gross);
    expect(basic).toBe(gross / 2);
    expect(rupees(field(id, "Payroll", /^PF/).trim())).toBe(basic * 0.12);
    expect(rupees(field(id, "Books", /^PF/))).toBe(basic * 0.12);
  });

  it("GST is 18% and the incentive is 2% of the order", () => {
    const order = rupees(field("signs", "Invoice", /^Order/));
    expect(rupees(field("signs", "Invoice", /^GST/))).toBe(order * 0.18);
    expect(rupees(field("signs", "Payroll", /incentive/))).toBe(order * 0.02);
  });

  it("starts on a Monday, as the homepage says", () => {
    expect(new Date(Date.UTC(2027, 2, 1)).getUTCDay()).toBe(1);
  });

  it("flags the only event that needs unbuilt products", () => {
    expect(
      COMPANY_EVENTS.filter((e) => e.includesPlanned).map((e) => e.id),
    ).toEqual(["signs"]);
  });
});
