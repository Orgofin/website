// Extends Vitest's `expect` with jest-dom matchers (toBeInTheDocument, etc.)
// and unmounts the rendered tree after each test so cases stay isolated.
// Loaded via `setupFiles` in vitest.config.ts.
import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});

// jsdom has no layout, so it is missing the browser APIs `ThreadField` measures
// with. The stubs make it draw nothing: component tests are about what a page
// says, the routing is unit-tested in record/route.test.ts, and the line itself
// is checked in a real browser (e2e/thread.spec.ts).
globalThis.ResizeObserver ??= class implements ResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
};

globalThis.IntersectionObserver ??= class {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
} as unknown as typeof IntersectionObserver;

if (typeof window !== "undefined") {
  Object.assign(SVGElement.prototype, {
    getTotalLength: () => 0,
    getPointAtLength: () => ({ x: 0, y: 0 }),
  });

  // Reduced motion, so nothing depends on animation timing.
  window.matchMedia ??= (query: string): MediaQueryList =>
    ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      // Deprecated pre-`addEventListener` API, still on the interface.
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
