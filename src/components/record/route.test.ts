import { describe, expect, it } from "vitest";

import {
  roundedPath,
  routeThread,
  type RouteOptions,
  type Stop,
} from "@/components/record/route";

const stop = (x: number, top: number, bottom: number): Stop => ({
  x,
  y: top + 20,
  top,
  bottom,
});

const base: RouteOptions = {
  margin: 10,
  height: 1000,
  besideText: false,
  enter: "margin",
  exit: "margin",
  stops: [stop(60, 200, 300), stop(400, 320, 420), stop(400, 440, 540)],
};

describe("routeThread", () => {
  it("only ever moves straight down or straight across", () => {
    const points = routeThread(base);
    points.slice(1).forEach((p, i) => {
      const prev = points[i]!;
      expect(p.x === prev.x || p.y === prev.y).toBe(true);
      expect(p.y).toBeGreaterThanOrEqual(prev.y);
    });
  });

  it("comes down from the logo and reaches the margin before the text", () => {
    const points = routeThread({ ...base, from: 40 });
    expect(points[0]).toEqual({ x: 40, y: 0 });
    expect(points[2]).toEqual({ x: 10, y: 14 });
    // With the first box beside the text there is no need for the margin.
    const beside = routeThread({ ...base, from: 40, besideText: true });
    expect(beside.slice(0, 3)).toEqual([
      { x: 40, y: 0 },
      { x: 40, y: 28 },
      { x: 60, y: 28 },
    ]);
  });

  it("enters and leaves on the page margin, so sections join up", () => {
    const points = routeThread(base);
    expect(points[0]).toEqual({ x: 10, y: 0 });
    expect(points.at(-1)).toEqual({ x: 10, y: 1000 });
  });

  it("crosses in the gap below a box, never through the next one", () => {
    const crossing = routeThread(base).filter((p) => p.y === 310);
    expect(crossing).toEqual([
      { x: 60, y: 310 },
      { x: 400, y: 310 },
    ]);
  });

  it("crosses at the top of the section when text sits beside the box", () => {
    const points = routeThread({ ...base, besideText: true });
    expect(points[1]!.y).toBeLessThan(40);
  });

  it("stops on the last knot when told to end there", () => {
    expect(routeThread({ ...base, exit: "end" }).at(-1)).toEqual({
      x: 400,
      y: 460,
    });
  });

  it("runs straight through a section that has nothing to visit", () => {
    expect(routeThread({ ...base, stops: [] })).toEqual([
      { x: 10, y: 0 },
      { x: 10, y: 1000 },
    ]);
  });
});

describe("roundedPath", () => {
  it("never cuts a corner by more than half of a short segment", () => {
    const d = roundedPath(
      [
        { x: 0, y: 0 },
        { x: 0, y: 8 },
        { x: 100, y: 8 },
      ],
      12,
    );
    expect(d).toBe("M0,0L0,4Q0,8 4,8L100,8");
  });

  it("is empty for no points", () => {
    expect(roundedPath([])).toBe("");
  });
});
