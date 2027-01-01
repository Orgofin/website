import { Knot } from "@/components/record/ThreadField";
import { HR_STAGES } from "@/lib/content/products";
import { cn } from "@/lib/utils";

/**
 * Hire to exit as a ruled table, not seven cards. "Pay" is inked in because it
 * is where the work is starting and where the compliance is. The thread runs
 * straight down the left edge.
 */
export function StageTable({ className }: { className?: string }) {
  return (
    <ol className={cn("border-fg border-t-2", className)}>
      {HR_STAGES.map(({ stage, does, compliance }) => {
        const focus = stage === "Pay";
        return (
          <li
            key={stage}
            data-thread-box=""
            className={cn(
              "border-border relative grid items-baseline gap-x-8 gap-y-1 border-b py-4 pr-4 pl-12 md:grid-cols-12 md:py-5",
              focus && "field-ink border-fg md:py-9",
            )}
          >
            <Knot
              className={cn(
                "top-7 left-4 md:top-11",
                focus && "md:top-[4.6rem]",
              )}
            />
            <h3
              className={cn(
                "width-poster md:col-span-3",
                focus ? "text-display-xl" : "text-display-lg",
              )}
            >
              {stage}
            </h3>
            <p className="text-body-lg text-pretty md:col-span-5 md:col-start-4">
              {does}
            </p>
            {compliance.length > 0 ? (
              <p className="text-mono-md text-fg-muted font-mono md:col-span-4 md:text-right">
                <span className="sr-only">Compliance: </span>
                {compliance.join(", ")}
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
