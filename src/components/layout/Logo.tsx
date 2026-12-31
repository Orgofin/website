import { KOLAM_DOTS, KOLAM_LINE, WORDMARK } from "./logo-art";

export type LogoProps = {
  /** Draw the line around the dots when the logo first appears. */
  drawn?: boolean;
};

/**
 * The Orgofin logo: a kolam, the pattern drawn at the door each morning in
 * South India, and the name. Five dots, and one unbroken line around them all.
 * The artwork and its rules are in docs/brand/brand-assets.md.
 *
 * The dots and the name never wait for the line, so the logo is there on first
 * paint and complete without motion.
 */
export function Logo({ drawn = false }: LogoProps) {
  return (
    <svg
      role="img"
      aria-label="Orgofin"
      viewBox="0 0 130 40"
      width={130}
      height={40}
      // The narrowest phones also fit a button and the menu beside it.
      className="text-fg shrink-0 max-[389px]:h-8.5 max-[389px]:w-auto"
    >
      <g transform="scale(.4)">
        <path
          d={KOLAM_LINE}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={7}
          // A little over the full length, or the join shows as a hairline.
          strokeDasharray={drawn ? 1.02 : undefined}
          className={drawn ? "animate-logo-draw" : undefined}
        />
        <g className="fill-thread">
          {KOLAM_DOTS.map(([x, y]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r={4} />
          ))}
        </g>
      </g>
      <path
        d={WORDMARK}
        transform="translate(48.5 26.4) scale(.26)"
        fill="currentColor"
      />
    </svg>
  );
}
