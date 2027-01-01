import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Source-text guards on the token layer. jsdom can't observe any of these, and
 * each has either broken in production or is a rule of the system
 * (design-system.md §2, §7).
 */
const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

describe("globals.css materials", () => {
  it("has no translucent chrome", () => {
    // 2026-08-01: a blurred, translucent header shipped see-through in Firefox.
    // Surfaces are solid now, so the whole class of bug is gone. Keep it gone.
    expect(css).not.toMatch(/backdrop-filter/);
  });

  it("re-scopes every semantic colour on each field", () => {
    // A token a field forgets to override keeps its white-page value there,
    // which is how ink text ends up on an ink background.
    const block = (start: string) =>
      css.slice(css.indexOf(start), css.indexOf("\n}", css.indexOf(start)));
    const names = (body: string) =>
      new Set([...body.matchAll(/^\s*--([a-z-]+):/gm)].map((m) => m[1]));
    const page = names(block(":root,\n.sheet {"));
    // The red field shows errors only inside a sheet, and has no tint.
    const exempt = {
      "field-ink": [],
      "field-red": ["accent-subtle", "danger"],
    };
    for (const [field, allowed] of Object.entries(exempt)) {
      const missing = [...page].filter(
        (n) => !names(block(`@utility ${field} {`)).has(n),
      );
      expect(missing, field).toEqual(allowed);
    }
    const dark = names(block(':root[data-theme="dark"] {'));
    expect([...page].filter((n) => !dark.has(n))).toEqual([]);
  });
});

describe("globals.css layering ladder", () => {
  const rungs = [...css.matchAll(/--z-([a-z-]+):\s*(\d+);/g)].map((m) => ({
    name: m[1],
    value: Number(m[2]),
  }));

  it("defines every rung the components consume", () => {
    expect(rungs.map((r) => r.name).sort()).toEqual([
      "banner",
      "blocker",
      "header",
      "modal",
      "overlay",
      "skip-link",
    ]);
  });

  it("assigns each rung a distinct value", () => {
    expect(new Set(rungs.map((r) => r.value)).size).toBe(rungs.length);
  });

  it("orders the ladder so chrome sits under its own menus and overlays", () => {
    const z = Object.fromEntries(rungs.map((r) => [r.name, r.value]));
    expect(z.header).toBeLessThan(z.banner);
    expect(z.banner).toBeLessThan(z.overlay);
    expect(z.overlay).toBeLessThan(z.modal);
    expect(z.modal).toBeLessThan(z.blocker);
    // The skip link is unusable if anything can cover it.
    expect(z["skip-link"]).toBe(Math.max(...rungs.map((r) => r.value)));
  });
});
