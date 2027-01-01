import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { Text } from "@/components/ui/Text";
import { LEGAL_ENTITY_NAME } from "@/lib/legal/constants";
import { CONTACT_EMAIL } from "@/lib/site/contact";
import { PAYROLL_CALCULATOR_ON } from "@/lib/site/payroll-calculator";
import { cn } from "@/lib/utils";

export type FooterColumn = {
  heading: string;
  links: readonly { label: string; href: string }[];
};

export type FooterProps = {
  columns?: readonly FooterColumn[];
  className?: string;
};

/**
 * information-architecture.md §4. Only routes that exist: the footer never
 * links a 404. Social profile URLs are still a pending founder fact.
 */
const DEFAULT_COLUMNS: readonly FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "HR & Payroll", href: "/hr-payroll" },
      { label: "Company Brain", href: "/company-brain" },
      { label: "Security", href: "/security" },
      ...(PAYROLL_CALCULATOR_ON
        ? [{ label: "Payroll calculator", href: "/payroll-calculator" }]
        : []),
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Vision", href: "/vision" },
      { label: "Contact", href: "/contact" },
      { label: "Investors", href: "/investors" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer({ columns = DEFAULT_COLUMNS, className }: FooterProps) {
  const year = new Date().getFullYear();

  /**
   * ONE string rather than JSX interpolation: the space between the year and
   * the entity name is JSX whitespace, and a reflow can drop it silently, which
   * is how both legal pages shipped reading `Orgofin(“we”…)` on 2026-07-24.
   */
  const copyright = `© ${year} ${LEGAL_ENTITY_NAME}. All rights reserved. · India → UK → USA`;

  return (
    <footer className={cn("bg-page mt-auto", className)}>
      <Container className="py-14 md:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
          <div className="col-span-2 flex flex-col items-start gap-4 md:col-span-12 lg:col-span-5">
            <Logo />
            <Text tone="muted" className="max-w-[26rem]">
              Connected software for Indian companies, starting with HR and
              payroll. In development.
            </Text>
            <a href={`mailto:${CONTACT_EMAIL}`} className="link text-body-md">
              {CONTACT_EMAIL}
            </a>
          </div>

          {columns.map((column) => (
            <nav
              key={column.heading}
              aria-label={column.heading}
              className="flex flex-col gap-3 md:col-span-4 lg:col-span-2 lg:first-of-type:col-start-7"
            >
              <p className="text-body-sm text-fg-muted">{column.heading}</p>
              <ul className="flex flex-col">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-accent text-body-md inline-block py-1 underline-offset-4 transition-colors hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="text-body-sm text-fg-muted border-border mt-14 border-t pt-6">
          {copyright}
        </p>
      </Container>
    </footer>
  );
}
