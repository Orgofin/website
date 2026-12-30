import { expect, test, type Page } from "@playwright/test";

/** How far apart the logo's end of the thread and the page's end are, in px. */
const handover = (page: Page) =>
  page.evaluate(() => {
    const ring = [
      ...document.querySelectorAll("header [data-thread-source]"),
    ].find((el) => el.getBoundingClientRect().width > 0)!;
    const drop = ring.getBoundingClientRect();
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

test("scrolling takes the lower line back and leaves the logo", async ({
  page,
}) => {
  await page.goto("/");
  const line = page.locator("header [data-thread-source]");
  await expect(line).toHaveCSS("clip-path", "inset(0px)");
  await page.evaluate(() => scrollTo(0, 400));
  await expect(line).toHaveCSS("clip-path", "inset(0px 0px 100%)");
  await page.evaluate(() => scrollTo(0, 0));
  await expect(line).toHaveCSS("clip-path", "inset(0px)");
});

test("the line meets the i, and the name stays one word", async ({ page }) => {
  await page.goto("/");
  const off = await page.evaluate(() => {
    const line = document.querySelector("header [data-thread-source]")!;
    const text = [...line.parentElement!.childNodes].find(
      (n) => n.nodeType === Node.TEXT_NODE && n.textContent === "Orgofin",
    )!;
    const i = document.createRange();
    i.setStart(text, 5);
    i.setEnd(text, 6);
    const a = i.getBoundingClientRect();
    const b = line.getBoundingClientRect();
    return Math.abs(a.left + a.width / 2 - (b.left + b.width / 2));
  });
  expect(off).toBeLessThan(0.5);
});
