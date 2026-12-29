import { cn } from "@/lib/utils";

/** The list from docs/product/copy.md §10, as papers that never touch. */
const TOOLS: readonly { job: string; tool: string; className: string }[] = [
  { job: "The accounts", tool: "Tally", className: "-rotate-3" },
  { job: "The customers", tool: "Zoho", className: "mt-14 rotate-2" },
  { job: "The people", tool: "Keka", className: "-mt-6 rotate-1" },
  { job: "Everything else", tool: "Slack", className: "mt-8 -rotate-2" },
];

export function FourTools() {
  return (
    <ul className="grid grid-cols-2 gap-6 sm:gap-10 lg:pt-4">
      {TOOLS.map(({ job, tool, className }) => (
        <li key={tool} className={cn("sheet self-start p-5 sm:p-7", className)}>
          <p className="text-body-sm text-fg-muted">{job}</p>
          <p className="text-display-lg width-poster mt-6">{tool}</p>
        </li>
      ))}
    </ul>
  );
}
