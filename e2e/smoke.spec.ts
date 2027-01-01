import { expect, test } from "@playwright/test";

import { ROUTES, routeLabel } from "./routes";

/**
 * Route-level smoke: every sitemap route renders, titles itself, and does so
 * without the browser complaining (E1.2.3, testing.md).
 *
 * The console assertion is the load-bearing part. A Next.js page can return 200
 * and look correct while a hydration mismatch, a failed chunk or a thrown
 * effect quietly degrades it to a static shell — the visible symptom is usually
 * "a button stopped working", noticed days later by a human.
 */
test.describe("smoke", () => {
  for (const route of ROUTES) {
    test(`${routeLabel(route)} renders cleanly`, async ({ page }) => {
      const problems: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error")
          problems.push(`console.error: ${msg.text()}`);
      });
      page.on("pageerror", (err) => problems.push(`pageerror: ${err.message}`));

      const response = await page.goto(route);
      expect(response?.status(), `${route} did not return 200`).toBe(200);

      // Exactly one *visible* h1 — heading order is a documented rule
      // (design-system.md §8) and a page with none is usually a section that
      // failed to render. Visible, not present: `MobileBlockScreen` renders its
      // own h1 into every page and hides it with `display: none` above 320px,
      // so it is in the DOM but out of the accessibility tree. Counting raw
      // elements would report 2 on every route and assert nothing useful.
      await expect(page.locator("h1:visible")).toHaveCount(1);
      await expect(page).toHaveTitle(/\S/);

      // The nav and footer chrome is layout-level; if it is missing on one
      // route, that route escaped the marketing layout.
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();

      expect(
        problems,
        `browser errors on ${route}:\n${problems.join("\n")}`,
      ).toEqual([]);
    });
  }

  test("the skip link is the first tab stop and moves focus to main", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: /Skip to content/i });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page.locator("#main-content")).toBeAttached();
  });
});

test.describe("retired pages", () => {
  // Merged in the 2026-12 redesign (ADR 0002). Old links must keep working.
  for (const [from, to] of [
    ["/platform", "/company-brain"],
    ["/products", "/hr-payroll"],
    ["/careers", "/about#careers"],
  ] as const) {
    test(`${from} permanently redirects to ${to}`, async ({
      page,
      request,
    }) => {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      await page.goto(from);
      expect(page.url().endsWith(to)).toBe(true);
    });
  }
});

test("every internal link and anchor resolves", async ({ page, request }) => {
  const seen = new Map<string, string>();
  for (const route of ROUTES) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((links) => links.map((a) => a.getAttribute("href") ?? ""));
    for (const href of hrefs) {
      if (href.startsWith("/") || href.startsWith("#")) {
        seen.set(href.startsWith("#") ? route + href : href, route);
      }
    }
  }
  for (const [href, foundOn] of seen) {
    const [path, anchor] = href.split("#");
    const response = await request.get(path || "/");
    expect(response.status(), `${href} (linked from ${foundOn})`).toBe(200);
    if (anchor) {
      expect(await response.text(), `${href} (from ${foundOn})`).toContain(
        `id="${anchor}"`,
      );
    }
  }
});

test("the investors page publishes no company projections", async ({
  request,
}) => {
  // Founder decision, 2026-12-30: shared privately, never on a public page.
  const html = await (await request.get("/investors")).text();
  for (const figure of [
    /\bARR\b/,
    /LTV/,
    /\bCAC\b/,
    /\bNRR\b/,
    /gross margin/i,
  ]) {
    expect(html).not.toMatch(figure);
  }
});

test("the data room's answer is on screen after submitting on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  // Stubbed: this must never write a lead or send an email.
  await page.route("**/api/data-room", (route) =>
    route.fulfill({ status: 202, json: { emailSent: true } }),
  );
  await page.goto("/investors/data-room");
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByLabel("Work email").fill("test@example.com");
  await page.getByLabel("Firm / Fund").fill("Test Fund");
  await page.getByRole("button", { name: "Request Access" }).click();
  await expect(page.getByText("Check your inbox")).toBeInViewport();
});

test("every page has a working share image, and most have their own", async ({
  request,
}) => {
  const seen = new Set<string>();
  for (const route of ROUTES) {
    const html = await (await request.get(route)).text();
    const image =
      /<meta property="og:image" content="(.*?)"/.exec(html)?.[1] ?? "";
    const { pathname } = new URL(image);
    const response = await request.get(pathname);
    expect(response.status(), `${route}: ${pathname}`).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
    if (["/", "/privacy", "/terms"].includes(route)) {
      expect(pathname).toBe("/og/default.png");
    } else {
      expect(pathname, `${route} needs its own share image`).not.toBe(
        "/og/default.png",
      );
      expect(seen.has(pathname), `${pathname} is used twice`).toBe(false);
      seen.add(pathname);
    }
    // No account is credited until a founder confirms one is ours (A5).
    expect(html, route).not.toContain("twitter:creator");
  }
});

test("titles and descriptions fit a search result", async ({ request }) => {
  const seen = new Set<string>();
  for (const route of ROUTES) {
    const html = await (await request.get(route)).text();
    const title = /<title>(.*?)<\/title>/.exec(html)?.[1] ?? "";
    const description =
      /<meta name="description" content="(.*?)"/.exec(html)?.[1] ?? "";
    expect(title.match(/Orgofin/g), `${route}: ${title}`).toHaveLength(1);
    expect(description.length, `${route}: ${description}`).toBeLessThan(161);
    expect(description.length, route).toBeGreaterThan(50);
    expect(seen.has(title), `duplicate title: ${title}`).toBe(false);
    seen.add(title);
  }
});
