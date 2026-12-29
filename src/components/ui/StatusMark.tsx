import { cn } from "@/lib/utils";

export type ProductStatus = "building" | "planned";

const LABEL: Record<ProductStatus, string> = {
  building: "In development",
  planned: "Planned",
};

export type StatusMarkProps = React.ComponentProps<"span"> & {
  status: ProductStatus;
  /** Replaces the standard label, for a status that needs its own words. */
  children?: React.ReactNode;
  /** What the status is about, e.g. "CRM". Rendered before the label. */
  subject?: string;
};

/**
 * The site's one way of saying how real something is: a solid thread for what
 * is in development, a dashed one for what is planned. The words carry the
 * meaning; the line repeats it (never colour or pattern alone).
 *
 * There is no "available" state because nothing is available. Add one when
 * something ships, not before.
 */
export function StatusMark({
  status,
  subject,
  className,
  children,
  ...rest
}: StatusMarkProps) {
  return (
    <span
      className={cn(
        "text-body-sm text-fg-muted inline-flex items-center gap-2.5",
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={cn(
          "border-thread w-7 shrink-0 border-t-[3px]",
          status === "planned" && "border-dashed",
        )}
      />
      <span>
        {children ??
          (subject
            ? `${subject}: ${LABEL[status].toLowerCase()}`
            : LABEL[status])}
      </span>
    </span>
  );
}
