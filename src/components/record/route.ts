/**
 * Geometry for the thread: pure functions, no DOM, so the routing rules are
 * unit-testable. `ThreadField` measures the page and hands boxes in here.
 */

export type Point = { x: number; y: number };

/** A knot and the box it belongs to, in the field's own coordinates. */
export type Stop = Point & { top: number; bottom: number };

export type RouteOptions = {
  /** x of the page margin, where the thread travels between sections. */
  margin: number;
  height: number;
  stops: readonly Stop[];
  /** Is there text to the left of the first box? Then the thread has to cross
   *  at the top of the section instead of just above the box. */
  besideText: boolean;
  /** `margin`: arrive down the page margin. `start`: begin at the first knot. */
  enter: "margin" | "start";
  /** x to arrive at from the header above, instead of the page margin. */
  from?: number;
  /** `margin`: return to the page margin and carry on. `end`: stop. */
  exit: "margin" | "end";
};

/** Gap between a box edge and a line passing it. */
const CLEARANCE = 10;
/** Where a crossing sits inside a section's top or bottom padding. */
const BAND = 28;

/**
 * Right-angled waypoints from knot to knot. The thread only ever runs down a
 * box's left gutter and across in the gap beneath it, so it never crosses text.
 */
export function routeThread({
  margin,
  height,
  stops,
  besideText,
  enter,
  from,
  exit,
}: RouteOptions): Point[] {
  const first = stops[0];
  const last = stops.at(-1);
  if (!first || !last) {
    return [
      { x: margin, y: 0 },
      { x: margin, y: height },
    ];
  }

  const points: Point[] = [];
  if (enter !== "start") {
    const y = besideText ? BAND : Math.max(CLEARANCE, first.top - CLEARANCE);
    if (from === undefined) {
      points.push({ x: margin, y: 0 }, { x: margin, y });
    } else if (besideText) {
      points.push({ x: from, y: 0 }, { x: from, y });
    } else {
      // Text runs the full width, so reach the margin before it starts.
      const over = BAND / 2;
      points.push({ x: from, y: 0 }, { x: from, y: over });
      points.push({ x: margin, y: over }, { x: margin, y });
    }
    points.push({ x: first.x, y });
  }
  points.push({ x: first.x, y: first.y });

  for (let i = 1; i < stops.length; i++) {
    const from = stops[i - 1];
    const to = stops[i];
    if (!from || !to) continue;
    if (Math.abs(from.x - to.x) > 1) {
      const y = Math.min(from.bottom + CLEARANCE, to.y);
      points.push({ x: from.x, y }, { x: to.x, y });
    }
    points.push({ x: to.x, y: to.y });
  }

  if (exit === "margin") {
    const y = height - BAND;
    points.push({ x: last.x, y }, { x: margin, y }, { x: margin, y: height });
  }
  return points;
}

/** SVG path through the waypoints with each corner eased by up to `radius`. */
export function roundedPath(points: readonly Point[], radius = 12): string {
  const [first] = points;
  if (!first) return "";
  let d = `M${first.x},${first.y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const here = points[i];
    const next = points[i + 1];
    if (!prev || !here) continue;
    if (!next) {
      d += `L${here.x},${here.y}`;
      continue;
    }
    const before = Math.hypot(here.x - prev.x, here.y - prev.y);
    const after = Math.hypot(next.x - here.x, next.y - here.y);
    const r = Math.min(radius, before / 2, after / 2);
    if (r < 0.5) {
      d += `L${here.x},${here.y}`;
      continue;
    }
    const a = {
      x: here.x - ((here.x - prev.x) / before) * r,
      y: here.y - ((here.y - prev.y) / before) * r,
    };
    const b = {
      x: here.x + ((next.x - here.x) / after) * r,
      y: here.y + ((next.y - here.y) / after) * r,
    };
    d += `L${a.x},${a.y}Q${here.x},${here.y} ${b.x},${b.y}`;
  }
  return d;
}
