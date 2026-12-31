import { expect, test } from "@playwright/test";

const offset = `getComputedStyle(document.querySelector("header .animate-logo-draw")).strokeDashoffset`;

test("the logo draws itself, ends whole, and draws again under the pointer", async ({
  page,
}) => {
  await page.goto("/");
  await expect.poll(() => page.evaluate(offset)).toBe("0px");
  await page.getByRole("banner").getByRole("link").first().hover();
  await expect.poll(() => page.evaluate(offset)).not.toBe("0px");
  await expect.poll(() => page.evaluate(offset)).toBe("0px");
});

test("the logo is simply there with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(offset)).toBe("0px");
});
