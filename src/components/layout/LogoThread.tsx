"use client";

import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

/** One circuit trace of the delivered mark, and the ring it ends in, in the
 *  light file's own coordinates. The dark file is the same drawing, offset. */
const TRACE =
  "M905.5 1153.5V1350H924.3V1452H1010.5L1035.3 1476.8L1081.5 1516.3";
const RING = { x: 1109.5, y: 1541.3, r: 37.5 };

const FILES = [
  { box: [1578.03, 1602.97], dx: 0, dy: 0, className: "dark:hidden" },
  {
    box: [1848.93, 1831.76],
    dx: 136.12,
    dy: 116.09,
    className: "hidden dark:block",
  },
] as const;

/**
 * Grows one circuit trace out of the logo and down to the header's edge, where
 * the homepage's thread picks it up (`ThreadField enter="logo"`). It is laid
 * over the mark; the artwork itself is untouched.
 *
 * Once the page scrolls, the other half has moved away, so the line draws back
 * into the mark and leaves the plain logo. It returns at the top of the page.
 *
 * `drop` is the distance in px from the bottom of the mark to that edge.
 */
export function LogoThread({ size, drop }: { size: number; drop: number }) {
  const scrolled = useScrolled();
  return FILES.map(({ box: [w, h], dx, dy, className }) => {
    const px = Math.max(w, h) / size;
    const top = RING.y + RING.r;
    const end = h - dy + drop * px;
    return (
      <svg
        key={className}
        viewBox={`${-dx} ${-dy} ${w} ${h}`}
        width={size}
        height={size}
        aria-hidden="true"
        data-away={scrolled || undefined}
        className={cn(
          "group text-thread pointer-events-none absolute top-0 left-0 overflow-visible print:hidden",
          className,
        )}
      >
        <path
          d={TRACE}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.4 * px}
          className="animate-trace"
        />
        <circle
          data-thread-source
          cx={RING.x}
          cy={RING.y}
          r={1.9 * px}
          className="animate-trace-ring"
          fill="var(--page)"
          stroke="currentColor"
          strokeWidth={1.4 * px}
        />
        {/* Widens from a circuit trace to the width of the thread. */}
        <path
          d={`M${RING.x - 0.7 * px} ${top + 0.6 * px}h${1.4 * px}L${RING.x + 1.5 * px} ${end}h${-3 * px}Z`}
          fill="currentColor"
          className="animate-trace-drop"
        />
      </svg>
    );
  });
}
