"use client";

import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

/** From the right edge of the word to the middle of its i, in this typeface.
 *  Measured; measure again if the typeface or weight changes. */
const I_CENTRE = "0.695em";

/**
 * "Orgofin", joined to the mark: a line leaves one neuron of the brain, runs
 * over the name and ties on as the dot of the i. The mark is not edited.
 *
 * With `threadDrop`, the line carries on through the i to the header's edge,
 * that many px below the mark, where the homepage's thread picks it up. That
 * last part draws back once the page scrolls; the rest is the logo.
 *
 * Measurements are for the 48px mark and `heading-md`, the one size in use.
 */
export function LogoWord({ threadDrop }: { threadDrop?: number }) {
  const scrolled = useScrolled();
  const live = threadDrop !== undefined;
  return (
    <span
      className="text-heading-md text-fg relative isolate inline-block whitespace-nowrap"
      data-away={scrolled || undefined}
    >
      {/* One plain word, for screen readers and voice control. */}
      Orgofin
      {/* From the neuron at (35, 3) of the light mark, (33, 6) of the dark. */}
      <span
        className={cn(
          "border-thread absolute -top-[14px] -left-[18px] h-[7px] rounded-tl-[5px] border-t-[1.5px] border-l-[1.5px] dark:-left-[20px] dark:h-[10px]",
          live && "animate-word-over",
        )}
        style={{ right: `calc(${I_CENTRE} + 5px)` }}
      />
      <span
        className={cn(
          "border-thread absolute -top-[14px] h-[16px] w-[6px] rounded-tr-[5px] border-t-[1.5px] border-r-[1.5px]",
          live && "animate-word-down",
        )}
        style={{ right: `calc(${I_CENTRE} - 0.75px)` }}
      />
      {/* The ring covers the i's own dot. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 8 8"
        className="text-thread absolute top-[1px] size-2"
        style={{ right: `calc(${I_CENTRE} - 4px)` }}
      >
        <circle
          cx="4"
          cy="4"
          r="2.7"
          fill="var(--page)"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
      {live && (
        <span
          data-thread-source
          className="bg-thread animate-trace-drop absolute top-[20px] -z-10 w-[3px]"
          style={{
            right: `calc(${I_CENTRE} - 1.5px)`,
            height: threadDrop + 17.2,
          }}
        />
      )}
    </span>
  );
}
