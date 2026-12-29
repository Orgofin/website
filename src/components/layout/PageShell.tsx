import { cn } from "@/lib/utils";

export type PageShellProps = React.ComponentProps<"div">;

/**
 * The outermost page frame. It does not cap width: colour fields run edge to
 * edge on any screen, and `Container` caps the content inside them.
 */
export function PageShell({ className, children, ...rest }: PageShellProps) {
  return (
    <div className={cn("flex w-full flex-1 flex-col", className)} {...rest}>
      {children}
    </div>
  );
}
