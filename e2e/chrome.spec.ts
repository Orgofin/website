import { expect, test, type Page } from "@playwright/test";

/**
 * Occlusion invariants for the site chrome (design-system.md §7).
 *
 * This file exists because of a real production defect (2026-08-01): the sticky
 * header was a translucent tint and page content read straight through it. The
 * header and menu are solid now. These tests read computed style in a real
 * engine, so they catch any future surface that is translucent without a blur.
 *
 * Tests that only read style wait for `domcontentloaded`; tests that click wait
 * for `load`, because they need React to have hydrated.
 */

type Surface = { alpha: number; backdropFilter: string; zIndex: string };

/** Effective alpha of an element's own background, plus its filter state. */
async function surfaceOf(page: Page, selector: string): Promise<Surface> {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error(`no element for ${sel}`);
    const cs = getComputedStyle(el);
    const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/);
    const parts = m?.[1] ? m[1].split(",").map((s) => parseFloat(s)) : [];
    return {
      alpha: parts.length > 3 ? (parts[3] ?? 1) : 1,
      // Firefox exposes only the unprefixed property; Chromium aliases both.
      // Reading the unprefixed one is what makes the -webkit--only build fail.
      backdropFilter: cs.backdropFilter,
      zIndex: cs.zIndex,
    };
  }, selector);
}

/**
 * The core rule, and the one worth stating once: a surface that page content
 * passes behind is legible **either** because it is opaque **or** because it is
 * translucent *and* blurred. Translucent-without-blur is the defect state, and
 * it is exactly what shipped.
 */
function assertOccludes(s: Surface, name: string, minAlphaWithBlur: number) {
  const blurred = s.backdropFilter !== "none" && s.backdropFilter !== "";
  if (!blurred) {
    expect(
      s.alpha,
      `${name}: no backdrop-filter is applied, so the background must be fully ` +
        `opaque. alpha=${s.alpha} means content shows through. This is the ` +
        `production defect from 2026-08-01 — most likely the @supports guard ` +
        `or the -webkit-/unprefixed declaration order in globals.css.`,
    ).toBe(1);
    return;
  }
  expect(
    s.alpha,
    `${name}: blurred, but at alpha=${s.alpha} the blur alone is not enough to ` +
      `occlude high-contrast content.`,
  ).toBeGreaterThanOrEqual(minAlphaWithBlur);
}

test.describe("site chrome", () => {
  test("the header occludes content at every scroll position", async ({
    page,
  }) => {
    await page.goto("/company-brain", { waitUntil: "domcontentloaded" });
    const header = "header";
    await expect(page.locator(header)).toBeVisible();

    // At rest, and again scrolled — the header must never pass through a
    // transparent state. It previously swapped material on scroll, so the
    // top-of-page state and the scrolled state were genuinely different.
    for (const y of [0, 900]) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(400);
      const s = await surfaceOf(page, header);
      assertOccludes(s, `header at scrollY=${y}`, 0.7);
    }
  });

  test("the header hit-tests above page content", async ({ page }) => {
    await page.goto("/company-brain", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(300);

    const covered = await page.evaluate(() => {
      const h = document.querySelector("header");
      if (!h) return false;
      const r = h.getBoundingClientRect();
      const hit = document.elementFromPoint(r.width / 2, r.height / 2);
      return !!hit && h.contains(hit);
    });
    expect(
      covered,
      "a point inside the header resolved to page content behind it — the " +
        "header is not on top of the scroll layer",
    ).toBe(true);
  });

  test("the mobile drawer is opaque enough to read over content", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 780 });
    // Full `load` — clicking the menu trigger requires hydration (see above).
    await page.goto("/company-brain");
    await page.evaluate(() => window.scrollTo(0, 900));

    await page.getByRole("button", { name: "Open menu" }).click();
    const drawer = page.locator('[role="dialog"][data-state="open"]');
    await expect(drawer).toBeVisible();

    const s = await surfaceOf(page, '[role="dialog"][data-state="open"]');
    assertOccludes(s, "mobile nav drawer", 0.95);
  });
});

test("the layering ladder is fully defined and strictly ordered", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const z = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    const names = [
      "header",
      "banner",
      "overlay",
      "modal",
      "blocker",
      "skip-link",
    ];
    return Object.fromEntries(
      names.map((n) => [n, cs.getPropertyValue(`--z-${n}`).trim()]),
    );
  });

  for (const [name, value] of Object.entries(z)) {
    expect(value, `--z-${name} is not defined in globals.css`).not.toBe("");
  }

  const n = (k: string) => Number(z[k]);
  expect(n("header")).toBeLessThan(n("banner"));
  expect(n("banner")).toBeLessThan(n("overlay"));
  expect(n("overlay")).toBeLessThan(n("modal"));
  expect(n("modal")).toBeLessThan(n("blocker"));
  // The skip link is the accessibility entry point to the whole page. If
  // anything can cover it, keyboard users have no way in.
  expect(n("skip-link")).toBe(Math.max(...Object.values(z).map(Number)));
});
