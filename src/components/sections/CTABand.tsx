import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { Container } from "@/components/layout/Container";
import { Knot, ThreadField } from "@/components/record/ThreadField";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

export type CTABandProps = {
  /** Anchor id: the nav's "Get early access" links here. */
  id?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Attribution tag forwarded to the waitlist signup. */
  source?: string;
};

/**
 * The page's one red field, where the thread ends: on the one paper the visitor
 * fills in. Reused at the foot of every non-legal page
 * (information-architecture.md §6).
 */
export function CTABand({
  id = "waitlist",
  title = "Be one of the first companies we build with.",
  subtitle = "Tell us where to write. We will be in touch when there is something real to try, and we will want to know what you think of it.",
  source,
}: CTABandProps) {
  return (
    <ThreadField
      id={id}
      exit="end"
      className="field-red"
      aria-labelledby={`${id}-title`}
    >
      <Container className="grid grid-cols-1 items-center gap-x-16 gap-y-12 py-20 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Heading id={`${id}-title`} size="display-xl" balance>
            {title}
          </Heading>
          <Text size="body-lg" className="mt-6 max-w-[32rem]">
            {subtitle}
          </Text>
        </div>
        <div
          data-thread-box=""
          className="sheet relative p-6 pl-12 sm:p-8 sm:pl-14 lg:col-span-5"
        >
          {/* White thread to the edge of the paper, blue once it is on it. */}
          <Knot bare className="-top-1.5 left-4" />
          <span
            aria-hidden="true"
            className="bg-thread absolute top-0 left-[1.3125rem] h-8 w-[3px] sm:h-10"
          />
          <span
            aria-hidden="true"
            className="border-thread bg-page absolute top-8 left-[0.9375rem] size-[0.9375rem] rounded-full border-[3px] sm:top-10"
          />
          <WaitlistForm source={source} />
        </div>
      </Container>
    </ThreadField>
  );
}
