import {
  Heading,
  type HeadingLevel,
  type HeadingSize,
} from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";

export type SectionHeadingProps = {
  /** The headline. Copy comes from the caller, never imported here. */
  title: React.ReactNode;
  /** Goes on the heading element, for `aria-labelledby`. */
  id?: string;
  /** One or two plain sentences beneath the title. */
  subtitle?: React.ReactNode;
  /** Semantic heading level: document order, not visual size. */
  level?: HeadingLevel;
  size?: HeadingSize;
  className?: string;
};

/**
 * Headline plus a short explanation, always left-aligned. There is deliberately
 * no eyebrow and no centred variant: both were how every section of the old
 * site came to look the same (ADR 0002).
 */
export function SectionHeading({
  title,
  id,
  subtitle,
  level = 2,
  size,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col items-start gap-5", className)}>
      <Heading id={id} level={level} size={size} balance>
        {title}
      </Heading>
      {subtitle ? (
        <Text size="body-lg" tone="muted" balance className="max-w-[38rem]">
          {subtitle}
        </Text>
      ) : null}
    </div>
  );
}
