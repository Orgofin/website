"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { type PointerEvent, useState } from "react";

import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export type NavLink = {
  label: string;
  href: string;
};

export type NavbarProps = {
  items?: readonly NavLink[];
  /** Links that only appear in the mobile menu and the footer. */
  secondaryItems?: readonly NavLink[];
  cta?: NavLink;
};

/** information-architecture.md §2. Four links, no dropdowns. */
const DEFAULT_ITEMS: readonly NavLink[] = [
  { label: "HR & Payroll", href: "/hr-payroll" },
  { label: "Company Brain", href: "/company-brain" },
  { label: "Security", href: "/security" },
  { label: "About", href: "/about" },
];

const DEFAULT_SECONDARY: readonly NavLink[] = [
  { label: "Vision", href: "/vision" },
  { label: "Contact", href: "/contact" },
];

function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Draws the logo again, unless it is still being drawn. */
function redrawLogo(event: PointerEvent<HTMLElement>) {
  for (const animation of event.currentTarget.getAnimations({
    subtree: true,
  })) {
    if (animation.playState === "finished") animation.play();
  }
}

/**
 * Site navigation. Solid at every scroll position: page content, including the
 * thread, passes behind it and must never read through (design-system.md §7).
 */
export function Navbar({
  items = DEFAULT_ITEMS,
  secondaryItems = DEFAULT_SECONDARY,
  cta,
}: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-page border-border sticky top-0 z-[var(--z-header)] w-full border-b">
      <Container>
        <nav
          className="flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6"
          aria-label="Primary"
        >
          <Link href="/" aria-label="Orgofin home" onPointerEnter={redrawLogo}>
            <Logo drawn />
          </Link>

          <ul className="ml-auto hidden items-center gap-8 lg:flex">
            {items.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "text-body-md hover:border-thread inline-block border-b-[3px] py-2 transition-colors",
                      active ? "border-thread" : "border-transparent",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {/* Phones have no room for it beside the button: it is in the menu. */}
            <ThemeToggle className="max-sm:hidden" />
            {cta && (
              <Button asChild size="sm" className="max-[359px]:hidden">
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            )}

            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  iconOnly
                  className="lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu size={24} aria-hidden="true" />
                </Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="bg-scrim fixed inset-0 z-[var(--z-overlay)]" />
                <Dialog.Content className="bg-page data-[state=open]:animate-in data-[state=open]:slide-in-from-top-4 fixed inset-x-0 top-0 z-[var(--z-modal)] max-h-dvh overflow-y-auto px-5 pb-8 sm:px-8">
                  <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Site navigation links
                  </Dialog.Description>
                  <div className="flex h-[4.5rem] items-center justify-between">
                    <Logo />
                    <ThemeToggle className="ml-auto sm:hidden" />
                    <Dialog.Close asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        iconOnly
                        aria-label="Close menu"
                      >
                        <X size={24} aria-hidden="true" />
                      </Button>
                    </Dialog.Close>
                  </div>
                  <ul>
                    {items.map((item) => (
                      <li key={item.href} className="border-border border-t">
                        <Dialog.Close asChild>
                          <Link
                            href={item.href}
                            aria-current={
                              isActivePath(pathname, item.href)
                                ? "page"
                                : undefined
                            }
                            className="text-display-lg width-poster aria-[current]:text-accent block py-3"
                          >
                            {item.label}
                          </Link>
                        </Dialog.Close>
                      </li>
                    ))}
                  </ul>
                  <div className="border-border flex flex-wrap items-center gap-x-6 gap-y-4 border-t pt-6">
                    {cta && (
                      <Dialog.Close asChild>
                        <Button asChild>
                          <Link href={cta.href}>{cta.label}</Link>
                        </Button>
                      </Dialog.Close>
                    )}
                    {secondaryItems.map((item) => (
                      <Dialog.Close asChild key={item.href}>
                        <Link href={item.href} className="link py-2">
                          {item.label}
                        </Link>
                      </Dialog.Close>
                    ))}
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </nav>
      </Container>
    </header>
  );
}
