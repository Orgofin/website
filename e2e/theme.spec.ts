import { expect, test, type Page } from "@playwright/test";

/** Retries, because a colour change lands on the next frame. */
const expectPage = (page: Page, colour: string) =>
  expect(page.locator("body")).toHaveCSS("background-color", colour);

const LIGHT = "rgb(255, 255, 255)";
const DARK = "rgb(25, 22, 21)";

test("light by default, and the toggle's choice survives a reload", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });

  await page.goto("/");
  await expectPage(page, LIGHT);

  const toggle = page.getByRole("switch", { name: "Dark theme" });
  await expect(toggle).not.toBeChecked();
  await toggle.click();
  await expect(toggle).toBeChecked();
  await expectPage(page, DARK);

  await page.reload();
  await expect(toggle).toBeChecked();
  await expectPage(page, DARK);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    "content",
    "#191615",
  );

  await toggle.click();
  await expectPage(page, LIGHT);
  expect(errors).toEqual([]);
});

test("a dark visit is dark before React runs", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("orgofin-theme", "dark"));
  // Block the app's scripts; only the inline one in <head> is left.
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto("/");
  await expectPage(page, DARK);
});

test("papers stay paper in the dark", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("orgofin-theme", "dark"));
  await page.goto("/");
  const paper = page.locator(".sheet").first();
  await expect(paper).toHaveCSS("background-color", "rgb(235, 229, 226)");
  await expect(paper).toHaveCSS("color", "rgb(25, 22, 21)");
});

test("on a phone the toggle is in the menu", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  await expect(page.getByRole("switch")).toHaveCount(0);

  const menu = page.getByRole("button", { name: "Open menu" });
  const box = await menu.boundingBox();
  // Inside the 20px gutter, not merely on the screen.
  expect(box!.x + box!.width).toBeLessThanOrEqual(340);

  await menu.click();
  await page.getByRole("switch", { name: "Dark theme" }).click();
  await expectPage(page, DARK);
});
