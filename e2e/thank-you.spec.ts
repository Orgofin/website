import AxeBuilder from "@axe-core/playwright";

import { expect, test } from "./fixtures";

/** Not in the sitemap (noindex), so the route sweeps don't cover it. */
test("the thank-you page asks its question on any phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/waitlist/thank-you");
  const answers = page
    .getByRole("region", { name: /payday/ })
    .getByRole("listitem");
  await expect(answers).toHaveCount(5);

  const href = await answers.nth(1).getByRole("link").getAttribute("href");
  const mail = new URL(href ?? "");
  expect(mail.pathname).toBe("contact@orgofin.com");
  expect(mail.searchParams.get("subject")).toMatch(/^Payday: .*PF/);
  expect(mail.searchParams.get("body")).toContain("PF");

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
