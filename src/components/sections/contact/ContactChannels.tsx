import Link from "next/link";

import { mailtoUrl } from "@/lib/site/contact";

type Channel = {
  title: string;
  body: string;
  action: { label: string; href: string };
};

/**
 * Routes an enquiry instead of collecting it.
 *
 * Deliberately not a form (decision 2026-07-25): a form would be a third PII
 * collection point with its own table, migration and `/privacy` change.
 * Pre-filled `mailto:` subjects do the same routing and store nothing.
 *
 * Where a page already answers the question, the row links there first.
 */
const CHANNELS: readonly Channel[] = [
  {
    title: "The product",
    body: "What we are building, whether it would fit, and when you could realistically use it.",
    action: {
      label: "Ask about the product",
      href: mailtoUrl("Product enquiry"),
    },
  },
  {
    title: "Accountants and advisers",
    body: "If you look after compliance for Indian businesses, tell us about your practice.",
    action: {
      label: "Suggest working together",
      href: mailtoUrl("Partnership enquiry"),
    },
  },
  {
    title: "Investors",
    body: "The thesis, the market and the plan are on one page. Read that first, then write.",
    action: { label: "Read the investor page", href: "/investors" },
  },
  {
    title: "Press",
    body: "We are pre-launch, so there is more plan than track record. Happy to talk about both.",
    action: {
      label: "Send a press question",
      href: mailtoUrl("Press enquiry"),
    },
  },
  {
    title: "Your data",
    body: "To see, correct or delete anything we hold about you.",
    action: { label: "Read the privacy policy", href: "/privacy" },
  },
];

export function ContactChannels() {
  return (
    <ul className="border-fg border-t-2">
      {CHANNELS.map(({ title, body, action }) => (
        <li
          key={title}
          className="border-border grid items-baseline gap-x-8 gap-y-2 border-b py-6 md:grid-cols-12"
        >
          <h3 className="text-heading-lg width-heading md:col-span-4">
            {title}
          </h3>
          <p className="text-body-md text-fg-muted md:col-span-5">{body}</p>
          <p className="md:col-span-3 md:text-right">
            {action.href.startsWith("/") ? (
              <Link href={action.href} className="link">
                {action.label}
              </Link>
            ) : (
              <a href={action.href} className="link">
                {action.label}
              </a>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
