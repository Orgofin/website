import { PageHero } from "@/components/sections/PageHero";

/** Investors hero: the page's single `<h1>`. Copy from docs/product/copy.md §6. */
export function InvestorsHero() {
  return (
    <PageHero
      title="We’re not pitching a feature. We’re pitching a category."
      lead="Company Brain plus Agent-as-a-Service: a $500B+ addressable market moving from fragmented tools to unified intelligence."
    />
  );
}
