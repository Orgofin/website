import { expect, test, type Page } from "@playwright/test";

/** How far apart the logo's end of the thread and the page's end are, in px. */
const handover = (page: Page) =>
  page.evaluate(() => {
    const ring = [
      ...document.querySelectorAll("header [data-thread-source]"),
    ].find((el) => el.getBoundingClientRect().width > 0)!;
    const drop = ring.nextElementSibling!.getBoundingClientRect();
    const line = document.querySelector<SVGPathElement>(
      "main section path.thread-line",
    )!;
    const svg = line.ownerSVGElement!.getBoundingClientRect();
    const start = line.getPointAtLength(0);
    const header = document
      .querySelector("header")!
      .getBoundingClientRect().bottom;
    return {
      x: Math.abs(drop.left + drop.width / 2 - svg.left - start.x),
      y: Math.abs(drop.bottom - header),
    };
  });

/** The homepage's thread starts in the logo: the two halves must meet. */
for (const width of [320, 390, 768, 1280]) {
  for (const theme of ["light", "dark"]) {
    test(`the logo hands the thread over at ${width}px, ${theme}`, async ({
      page,
    }) => {
      await page.addInitScript(
        (t) => localStorage.setItem("orgofin-theme", t),
        theme,
      );
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      const path = page.locator("main section path.thread-line").first();
      await expect(path).toBeAttached();
      const gap = await handover(page);
      expect(gap.x).toBeLessThan(0.75);
      expect(gap.y).toBeLessThan(0.75);
    });
  }
}

test("other pages keep the plain logo", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("header [data-thread-source]")).toHaveCount(0);
});

test("switching theme keeps the two halves together", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.locator("main section path.thread-line").first(),
  ).toBeAttached();
  await page.getByRole("switch", { name: "Dark theme" }).click();
  await expect.poll(async () => (await handover(page)).x).toBeLessThan(0.75);
});

test("scrolling takes the line back into the logo", async ({ page }) => {
  await page.goto("/");
  const away = page.locator("header svg[data-away]");
  await expect(
    page.locator("header [data-thread-source]").first(),
  ).toBeAttached();
  await expect(away).toHaveCount(0);
  await page.evaluate(() => scrollTo(0, 400));
  await expect(away.first()).toBeAttached();
  await expect(page.locator("header [data-thread-source]").first()).toHaveCSS(
    "opacity",
    "0",
  );
  await page.evaluate(() => scrollTo(0, 0));
  await expect(away).toHaveCount(0);
});
