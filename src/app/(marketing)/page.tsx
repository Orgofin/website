import { AskWhy } from "@/components/sections/AskWhy";
import { CTABand } from "@/components/sections/CTABand";
import {
  MondayMorning,
  RestOfTheCompany,
  RetypedPapers,
  TellItOnce,
  TrueToday,
  WhereWeStart,
} from "@/components/sections/home";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({ path: "/" });

/**
 * Home: one new employee, one thread (docs/product/copy.md §1). Each section
 * answers the question the last one raised, and one line runs from the first
 * paper to the early-access form.
 */
export default function Home() {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <TellItOnce />
      <RetypedPapers />
      <MondayMorning />
      <AskWhy withLink />
      <WhereWeStart />
      <RestOfTheCompany />
      <TrueToday />
      <CTABand source="home-waitlist" />
    </main>
  );
}
