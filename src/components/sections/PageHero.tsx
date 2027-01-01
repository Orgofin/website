import { Container } from "@/components/layout/Container";
import { ThreadField } from "@/components/record/ThreadField";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";

export type PageHeroProps = {
  title: React.ReactNode;
  lead: React.ReactNode;
  /** Sits under the lead: a status, a link. */
  footer?: React.ReactNode;
  /** The page's own exhibit. With one, text and exhibit share the row; without,
   *  the headline runs wide and the lead hangs below it to the right. */
  children?: React.ReactNode;
};

/** The top of an inner page, and its single `<h1>`. */
export function PageHero({ title, lead, footer, children }: PageHeroProps) {
  const exhibit = Boolean(children);
  return (
    <ThreadField enter="start" aria-labelledby="page-title">
      <Container className="grid grid-cols-1 gap-x-16 gap-y-10 pt-12 pb-20 md:pt-20 md:pb-28 lg:grid-cols-12">
        <div
          className={cn(
            exhibit
              ? "lg:col-span-6"
              : "grid grid-cols-1 gap-x-16 gap-y-8 lg:col-span-12 lg:grid-cols-12",
          )}
        >
          <Heading
            id="page-title"
            level={1}
            size={exhibit ? "display-xl" : "display-2xl"}
            balance
            className={cn(!exhibit && "lg:col-span-11")}
          >
            {title}
          </Heading>
          <div
            className={cn(exhibit ? "mt-7" : "lg:col-span-6 lg:col-start-6")}
          >
            <Text size="body-lg" className="max-w-[36rem]">
              {lead}
            </Text>
            {footer ? <div className="mt-6">{footer}</div> : null}
          </div>
        </div>
        {exhibit ? <div className="lg:col-span-6">{children}</div> : null}
      </Container>
    </ThreadField>
  );
}
