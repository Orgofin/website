import { StatusMark } from "@/components/ui/StatusMark";
import { SUITES } from "@/lib/content/products";
import { cn } from "@/lib/utils";

/** Tab positions, staggered like the tabs in a filing drawer. */
const TAB = [
  "ml-0",
  "ml-[8%] sm:ml-[12%]",
  "ml-[16%] sm:ml-[24%]",
  "ml-[24%] sm:ml-[36%]",
  "ml-[32%] sm:ml-[48%]",
  "ml-[40%] sm:ml-[60%]",
  "ml-[20%] sm:ml-[30%]",
  "ml-[4%] sm:ml-[6%]",
] as const;

/**
 * Eight suites as folders in one drawer. The one in development is solid; the
 * planned ones are dashed. Native `<details name>`: one open at a time, keyboard
 * and screen-reader behaviour for free, and it works without JavaScript.
 */
export function SuiteDrawer({ className }: { className?: string }) {
  return (
    <div className={cn("border-fg border-b-[6px]", className)}>
      {SUITES.map((suite, i) => {
        const planned = suite.status === "planned";
        return (
          <details
            key={suite.id}
            name="suites"
            open={i === 0}
            // Each row shows the face of the folder in front of it, so the row
            // under an open (ink) folder is ink too.
            className={cn(
              "group open:[&+details>summary]:bg-ink-field open:[&+details>summary]:border-ink-field",
            )}
          >
            <summary
              className={cn(
                "block cursor-pointer list-none [&::-webkit-details-marker]:hidden",
                i > 0 && "border-border-strong bg-page border-x-2 pt-3",
                i > 1 && "border-dashed",
              )}
            >
              <span
                className={cn(
                  "bg-page border-fg group-open:field-ink hover:bg-surface relative -mb-0.5 block w-fit border-2 border-b-0 px-4 py-2 transition-colors sm:px-6",
                  planned && "border-border-strong border-dashed",
                  "group-open:border-ink-field group-open:border-solid",
                  TAB[i],
                )}
              >
                <span className="text-heading-md width-heading">
                  {suite.name}
                </span>
                <span className="text-body-sm text-fg-muted ml-3 hidden group-open:text-inherit sm:inline">
                  {suite.area}
                </span>
              </span>
              {/* The folder's top edge; the tab covers its own stretch. */}
              <span
                aria-hidden="true"
                className={cn(
                  "border-fg block border-t-2 group-open:hidden",
                  planned && "border-border-strong border-dashed",
                )}
              />
            </summary>
            <div
              className={cn(
                "field-ink grid gap-x-16 gap-y-6 px-5 py-8 sm:px-8 md:grid-cols-12 md:py-12",
              )}
            >
              <div className="md:col-span-7">
                <p className="text-display-lg width-heading leading-[1.08] font-normal text-balance">
                  {suite.what}
                </p>
                <StatusMark status={suite.status} className="mt-6" />
              </div>
              <div className="md:col-span-5">
                <p className="text-body-sm text-fg-muted">
                  What it is meant to share
                </p>
                <p className="text-body-lg mt-2">{suite.shares}</p>
              </div>
            </div>
          </details>
        );
      })}
    </div>
  );
}
