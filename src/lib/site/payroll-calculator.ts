type Env = Readonly<Record<string, string | undefined>>;

/**
 * The calculator stays on `dev` until an accountant has checked it
 * (founder-inputs.md A11). Off unless something turns it on, so a missing
 * setting can never publish it. `SHOW_PAYROLL_CALCULATOR` beats the branch.
 */
export function showsPayrollCalculator(env: Env): boolean {
  const setting = env.SHOW_PAYROLL_CALCULATOR;
  if (setting) return setting === "true";
  return env.VERCEL_GIT_COMMIT_REF === "dev";
}

/** Server-only, and fixed when the site is built. */
export const PAYROLL_CALCULATOR_ON = showsPayrollCalculator(process.env);
