import { cn } from "@/lib/utils";

export type LogoProps = {
  /** Show the "Orgofin" wordmark next to the mark. Default true. */
  withWordmark?: boolean;
  /** Mark size in px (square). Default 48: the interior detail of this artwork
   *  only resolves from about 36px and is unambiguous at 48. */
  size?: number;
  className?: string;
};

/**
 * The Orgofin brand lockup: the delivered mark plus the wordmark.
 *
 * **The artwork is used unmodified.** Nothing here redraws, recolours or
 * restrokes it; an earlier redraw was rejected by the founders and the
 * delivered file is the design of record (docs/brand/brand-assets.md).
 *
 * The site has one, light, theme, so only the light-background file is used.
 * `public/brand/orgofin-mark-dark.svg` stays in the repository as delivered.
 */
export function Logo({ withWordmark = true, size = 48, className }: LogoProps) {
  return (
    // gap-1: the mark carries its own internal padding (founders, 2026-07-26).
    <span className={cn("inline-flex items-center gap-1", className)}>
      {/* next/image adds nothing for a vector and would need
          `dangerouslyAllowSVG` project-wide. The inline size beats Preflight's
          `img { height: auto }`, which would render it slightly off-square. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/orgofin-mark-light.svg"
        alt={withWordmark ? "" : "Orgofin home"}
        aria-hidden={withWordmark ? true : undefined}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="shrink-0"
      />
      {withWordmark && <span className="text-heading-md text-fg">Orgofin</span>}
    </span>
  );
}
