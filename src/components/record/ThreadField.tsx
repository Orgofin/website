"use client";

import { useEffect, useRef } from "react";

import {
  roundedPath,
  routeThread,
  type Point,
  type RouteOptions,
  type Stop,
} from "@/components/record/route";
import { subscribeTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const SVG_NS = "http://www.w3.org/2000/svg";
/** The thread is drawn down to this fraction of the viewport height. */
const READING_LINE = 0.78;

export type ThreadFieldProps = React.ComponentProps<"section"> & {
  /** `logo`: start where the header's logo lets the thread go. */
  enter?: RouteOptions["enter"] | "logo";
  exit?: RouteOptions["exit"];
  /** Leave the thread cut: a loose end at the top, picked up at the bottom. */
  cut?: boolean;
  /** Draw end to end on mount and whenever this value changes, instead of
   *  following the scroll. */
  drawKey?: string;
  /** Measure again when this changes, for knots that move without the field
   *  itself changing size. */
  routeKey?: string | number;
  /** Stop at this knot until the value is removed. */
  holdAt?: number;
};

/**
 * A page section the thread runs through: one blue line joining the records
 * inside it, and joining this section to the next one down the page margin.
 * It is the brand's single idea and its single piece of motion.
 *
 * Put `<Knot />` inside anything the thread should visit and `data-thread-box`
 * on the box around it. Positions are measured, so layout stays ordinary CSS.
 *
 * Purely decorative and purely additive: without JavaScript the records are all
 * still there and readable, and with reduced motion the line is simply complete.
 */
export function ThreadField({
  enter = "margin",
  exit = "margin",
  cut = false,
  drawKey,
  routeKey,
  holdAt,
  className,
  children,
  ...rest
}: ThreadFieldProps) {
  const fieldRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const reachedRef = useRef(0);
  const drawnRef = useRef(false);

  useEffect(() => {
    const field = fieldRef.current;
    const svg = svgRef.current;
    if (!field || !svg) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let path: SVGPathElement | null = null;
    let knots: { y: number; el: SVGCircleElement }[] = [];
    /** Path length available at each sampled height, for scroll drawing. */
    let samples: { y: number; length: number }[] = [];
    let total = 0;
    let height = 0;
    let frame = 0;
    let animation: Animation | undefined;

    const make = <T extends "path" | "circle">(tag: T, name: string) => {
      const el = document.createElementNS(SVG_NS, tag);
      el.setAttribute("class", name);
      svg.append(el);
      return el;
    };

    const draw = () => {
      frame = 0;
      if (!path) return;
      if (!still && drawKey === undefined) {
        const seen =
          window.innerHeight * READING_LINE - field.getBoundingClientRect().top;
        // At the very end of the page the reading line can't reach the last
        // knots, so the bottom of the document counts as having read it all.
        const atEnd =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;
        reachedRef.current = Math.max(
          reachedRef.current,
          atEnd ? height : Math.min(seen, height),
        );
      } else {
        reachedRef.current = height;
      }
      const hold = holdAt === undefined ? undefined : knots[holdAt]?.y;
      const y = Math.min(reachedRef.current, hold ?? Infinity);
      let length = 0;
      for (const s of samples) if (s.y <= y + 0.5) length = s.length;
      path.style.strokeDashoffset = String(total - length);
      for (const k of knots) k.el.dataset.on = String(k.y <= y + 0.5);
    };

    const measure = () => {
      const origin = field.getBoundingClientRect();
      if (origin.width === 0) {
        // Hidden: Next does this to the outgoing page during a navigation.
        svg.replaceChildren();
        path = null;
        return;
      }
      height = origin.height;
      const gutter = field.querySelector("[data-gutter]");
      const margin = gutter
        ? gutter.getBoundingClientRect().left -
          origin.left +
          parseFloat(getComputedStyle(gutter).paddingLeft) / 2
        : BASE_MARGIN;

      const stops: (Stop & { bare: boolean })[] = [];
      for (const knot of field.querySelectorAll("[data-knot]")) {
        const k = knot.getBoundingClientRect();
        if (k.width === 0) continue;
        const box = (
          knot.closest("[data-thread-box]") ?? knot
        ).getBoundingClientRect();
        stops.push({
          x: k.left + k.width / 2 - origin.left,
          y: k.top + k.height / 2 - origin.top,
          top: box.top - origin.top,
          bottom: box.bottom - origin.top,
          bare: knot.getAttribute("data-knot") === "bare",
        });
      }

      const from = enter === "logo" ? logoX(origin.left) : undefined;

      svg.replaceChildren();
      path = make("path", "thread-line");
      if (cut) {
        // Two loose ends. No draw state: this section is about its absence.
        const end = Math.min(120, height / 24);
        path.setAttribute(
          "d",
          `M${margin},0V${end}M${margin},${height - end / 2}V${height}`,
        );
        const loose: Point[] = [
          { x: margin, y: end },
          { x: margin, y: height - end / 2 },
        ];
        for (const p of loose) placeKnot(p);
        samples = [];
        total = 0;
        return;
      }
      path.setAttribute(
        "d",
        roundedPath(
          routeThread({
            margin,
            height,
            stops,
            besideText: (stops[0]?.x ?? 0) > origin.width * 0.4,
            enter: enter === "logo" ? (from ? "margin" : "start") : enter,
            from,
            exit,
          }),
        ),
      );
      total = path.getTotalLength();
      path.style.strokeDasharray = String(total);
      samples = [];
      let lowest = -Infinity;
      for (let l = 0; l <= total; l += 8) {
        lowest = Math.max(lowest, path.getPointAtLength(l).y);
        samples.push({ y: lowest, length: l });
      }
      samples.push({ y: height, length: total });
      if (exit === "end" && stops.length > 0) {
        const last = stops.at(-1);
        if (last) samples.push({ y: last.y, length: total });
      }
      samples.sort((a, b) => a.y - b.y || a.length - b.length);
      knots = stops
        .filter((s) => !s.bare)
        .map((s) => ({ y: s.y, el: placeKnot(s) }));
      draw();
    };

    const placeKnot = (p: Point) => {
      const el = make("circle", "thread-knot");
      el.setAttribute("cx", String(p.x));
      el.setAttribute("cy", String(p.y));
      el.setAttribute("r", "6");
      el.dataset.on = "true";
      return el;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    // The first callback fires on observe with the size just measured; only a
    // real change is worth a re-measure (and it would cut the draw short).
    let seenHeight = -1;
    let seenWidth = -1;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height: h } = entry.contentRect;
      const changed =
        seenHeight !== -1 && (h !== seenHeight || width !== seenWidth);
      seenHeight = h;
      seenWidth = width;
      if (changed) measure();
    });

    let live = true;
    const start = () => {
      measure();
      observer.observe(field);
      // Late webfont swaps move boxes without always resizing the field.
      if (document.fonts && document.fonts.status !== "loaded") {
        void document.fonts.ready.then(() => live && !animation && measure());
      }
      if (still) return;
      if (drawKey === undefined) {
        window.addEventListener("scroll", onScroll, { passive: true });
      } else if (path) {
        animation = path.animate(
          [{ strokeDashoffset: total }, { strokeDashoffset: 0 }],
          {
            duration: parseFloat(
              getComputedStyle(field).getPropertyValue("--motion-draw"),
            ),
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            // The first time, let the logo's own trace arrive.
            delay: enter === "logo" && !drawnRef.current ? LOGO_TRACE_MS : 0,
            fill: "backwards",
          },
        );
        drawnRef.current = true;
      }
    };

    // Measuring forces layout, and a page has up to ten of these. Each waits
    // until it is within a screen of view, so none of that lands on page load.
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        approach.disconnect();
        start();
      },
      { rootMargin: "100% 0px" },
    );
    if (drawKey === undefined) approach.observe(field);
    else start();
    // Each theme has its own logo file, and the drawing sits a pixel apart.
    const unsubscribe = enter === "logo" ? subscribeTheme(measure) : undefined;

    return () => {
      live = false;
      unsubscribe?.();
      approach.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      animation?.cancel();
    };
  }, [enter, exit, cut, drawKey, routeKey, holdAt]);

  return (
    <section
      ref={fieldRef}
      className={cn("relative w-full", className)}
      {...rest}
    >
      {children}
      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 size-full overflow-hidden print:hidden"
      />
    </section>
  );
}

/** How long the logo takes to let go of the thread (`trace` in globals.css). */
const LOGO_TRACE_MS = 800;

/** Where the thread leaves the header's logo, if this page shows it. */
function logoX(left: number): number | undefined {
  for (const el of document.querySelectorAll("header [data-thread-source]")) {
    const r = el.getBoundingClientRect();
    if (r.width > 0) return r.left + r.width / 2 - left;
  }
  return undefined;
}

/** Margin used if a field has no Container inside it. */
const BASE_MARGIN = 12;

/** Marks where the thread should tie on. Invisible; the line draws the dot. */
export function Knot({
  bare = false,
  className,
}: {
  /** Tie on without drawing the dot. */
  bare?: boolean;
  className?: string;
}) {
  return (
    <span
      data-knot={bare ? "bare" : ""}
      aria-hidden="true"
      className={cn("pointer-events-none absolute size-3", className)}
    />
  );
}
