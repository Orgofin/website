import { describe, expect, it } from "vitest";

import { showsPayrollCalculator } from "@/lib/site/payroll-calculator";

describe("showsPayrollCalculator", () => {
  it("shows on the dev branch", () => {
    expect(showsPayrollCalculator({ VERCEL_GIT_COMMIT_REF: "dev" })).toBe(true);
  });

  it.each(["uat", "main", "feature/dev", undefined])(
    "stays hidden on %s",
    (ref) => {
      expect(showsPayrollCalculator({ VERCEL_GIT_COMMIT_REF: ref })).toBe(
        false,
      );
    },
  );

  it("lets the setting decide either way", () => {
    expect(showsPayrollCalculator({ SHOW_PAYROLL_CALCULATOR: "true" })).toBe(
      true,
    );
    expect(
      showsPayrollCalculator({
        SHOW_PAYROLL_CALCULATOR: "false",
        VERCEL_GIT_COMMIT_REF: "dev",
      }),
    ).toBe(false);
  });

  it("treats anything but true as off", () => {
    expect(showsPayrollCalculator({ SHOW_PAYROLL_CALCULATOR: "1" })).toBe(
      false,
    );
  });
});
