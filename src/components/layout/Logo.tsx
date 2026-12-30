import { LogoThread } from "@/components/layout/LogoThread";
import { cn } from "@/lib/utils";

export type LogoProps = {
  /** Show the "Orgofin" wordmark next to the mark. Default true. */
  withWordmark?: boolean;
  /** Mark size in px (square). Default 48: the interior detail of this artwork
   *  only resolves from about 36px and is unambiguous at 48. */
  size?: number;
  /** Grow the page's thread out of the mark, down this many px below it. */
  threadDrop?: number;
  className?: string;
};

const MARKS = [
  { src: "/brand/orgofin-mark-light.svg", className: "dark:hidden" },
  { src: "/brand/orgofin-mark-dark.svg", className: "hidden dark:block" },
] as const;

/**
 * The Orgofin brand lockup: the delivered mark plus the wordmark.
 *
 * **The artwork is used unmodified.** Nothing here redraws, recolours or
 * restrokes it; an earlier redraw was rejected by the founders and the
 * delivered file is the design of record (docs/brand/brand-assets.md).
 *
 * Each theme shows the file delivered for that background. Both are in the
 * markup and CSS picks one, so the right mark is there on first paint; `lazy`
 * keeps the hidden one from downloading.
 */
export function Logo({
  withWordmark = true,
  size = 48,
  threadDrop,
  className,
}: LogoProps) {
  return (
    // gap-1: the mark carries its own internal padding (founders, 2026-07-26).
    <span className={cn("relative inline-flex items-center gap-1", className)}>
      {/* next/image adds nothing for a vector and would need
          `dangerouslyAllowSVG` project-wide. The inline size beats Preflight's
          `img { height: auto }`, which would render it slightly off-square. */}
      {MARKS.map(({ src, className: visibility }) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          loading="lazy"
          alt={withWordmark ? "" : "Orgofin home"}
          aria-hidden={withWordmark ? true : undefined}
          width={size}
          height={size}
          style={{ width: size, height: size }}
          className={cn("shrink-0", visibility)}
        />
      ))}
      {threadDrop !== undefined && <LogoThread size={size} drop={threadDrop} />}
      {withWordmark && <span className="text-heading-md text-fg">Orgofin</span>}
    </span>
  );
}
