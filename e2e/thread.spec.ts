import { expect, test, type Page } from "./fixtures";
import { ROUTES, routeLabel } from "./routes";

/**
 * The thread (design-system.md §6): one line, measured from the page, joining
 * the records. Its one unbreakable rule is that it never runs through text. It
 * is routed from live layout, so a copy change three sections away can break
 * that rule, and nobody would notice at the width it happened.
 */

/** Points on any thread that fall inside a line of visible text. */
async function collisions(page: Page): Promise<string[]> {
  // Fields are measured as they approach the viewport, so visit them all.
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  });
  // The sweep can outrun a slow engine, so stop at any field it left unmeasured.
  // One that stays empty while it is on screen is a real failure.
  const unmeasured = page.locator("main section svg:empty");
  await expect
    .poll(() =>
      unmeasured.evaluateAll((fields) => {
        fields[0]?.closest("section")?.scrollIntoView();
        return fields.length;
      }),
    )
    .toBe(0);
  return page.evaluate(() => {
    const hits: string[] = [];
    for (const path of document.querySelectorAll<SVGPathElement>(
      "main path.thread-line",
    )) {
      const section = path.closest("section");
      const svg = path.ownerSVGElement;
      if (!section || !svg) continue;
      const origin = svg.getBoundingClientRect();
      const texts: { rect: DOMRect; text: string }[] = [];
      const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const parent = node.parentElement;
        if (!node.textContent?.trim() || parent?.closest(".sr-only")) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) {
          if (rect.width > 1)
            texts.push({ rect, text: node.textContent.trim().slice(0, 40) });
        }
      }
      const total = path.getTotalLength();
      for (let l = 0; l <= total; l += 5) {
        const p = path.getPointAtLength(l);
        const x = p.x + origin.left;
        const y = p.y + origin.top;
        const hit = texts.find(
          ({ rect }) =>
            x > rect.left - 1 &&
            x < rect.right + 1 &&
            y > rect.top + 3 &&
            y < rect.bottom - 3,
        );
        if (hit) {
          hits.push(`"${hit.text}" at ${Math.round(x)},${Math.round(y)}`);
          break;
        }
      }
    }
    return hits;
  });
}

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`the thread never crosses text at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ROUTES) {
      await page.goto(route);
      expect(await collisions(page), routeLabel(route)).toEqual([]);
    }
  });
}

test("choosing an event re-ties the thread to the new papers", async ({
  page,
}) => {
  await page.goto("/");
  for (const name of ["A customer signs", "Someone leaves"]) {
    await page.getByRole("button", { name }).click();
    await page.waitForTimeout(200);
    const drift = await page.evaluate(() => {
      const hero = document.querySelector("main section");
      if (!hero) return [Infinity];
      const centre = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
      };
      const dots = [...hero.querySelectorAll("circle")].map(centre);
      return [...hero.querySelectorAll("[data-knot]")].map((knot, i) => {
        const a = centre(knot);
        const b = dots[i] ?? { x: Infinity, y: Infinity };
        return Math.hypot(a.x - b.x, a.y - b.y);
      });
    });
    expect(drift).toHaveLength(5);
    expect(Math.max(...drift)).toBeLessThan(1.5);
  }
});

test("the morning waits for approval, then the thread moves on", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("section", {
    has: page.getByRole("heading", { name: "Asha joins on Monday." }),
  });
  const reached = () => section.locator('circle[data-on="true"]').count();
  await section.scrollIntoViewIfNeeded();
  await expect.poll(reached).toBe(4);
  await section.getByRole("button", { name: "Approve" }).click();
  await expect.poll(reached).toBe(7);
});

test("leaving a page by a client-side navigation throws nothing", async ({
  page,
}) => {
  // Next hides the outgoing page before removing it, so its sections report a
  // width of zero. Measuring that threw on every section until 2026-12-29.
  // Wide enough for the header links to be out of the menu.
  await page.setViewportSize({ width: 1280, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/api/waitlist", (route) =>
    route.fulfill({ json: { ok: true } }),
  );
  await page.goto("/");
  const form = page.locator("#waitlist");
  await form.getByRole("textbox", { name: "Work email" }).fill("a@example.com");
  await form.getByRole("button", { name: "Get early access" }).click();
  await page.waitForURL("**/waitlist/thank-you");
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page.locator("main section circle").first()).toBeAttached();
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Security" })
    .click();
  await page.waitForURL("**/security");
  await page.goBack();
  await expect(page.locator("main section circle").first()).toBeAttached();
  expect(errors).toEqual([]);
});

test("choosing a phrase points to the paper behind it", async ({ page }) => {
  await page.goto("/company-brain");
  const phrase = page.getByRole("button", { name: "R. Menon approved" });
  await phrase.click();
  await expect(phrase).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.locator("#ask-source article", { has: page.locator("[data-knot]") }),
  ).toContainText("Approval");
});

test("only one folder is open at a time", async ({ page }) => {
  await page.goto("/vision");
  await page.locator("summary", { hasText: "CRM" }).click();
  await expect(page.locator("details[open]")).toHaveCount(1);
  await expect(page.locator("details[open]")).toContainText("WhatsApp");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the homepage still tells the whole story", async ({ page }) => {
    await page.goto("/");
    for (const heading of [
      "Tell your company once.",
      "Offer letter",
      "Today, you tell it six times.",
      "Pay Asha ₹60,000 a month from March?",
      "Ask why, and it can tell you.",
      "What is true today.",
    ]) {
      await expect(
        page.getByRole("heading", { name: heading }).first(),
      ).toBeVisible();
    }
  });
});
