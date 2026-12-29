import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Navbar } from "@/components/layout/Navbar";

vi.mock("next/navigation", () => ({ usePathname: () => "/company-brain" }));

describe("Navbar", () => {
  it("is solid, so page content never reads through it", () => {
    // Production defect, 2026-08-01: a translucent header let content through
    // (design-system.md §7). The header is now simply the page colour.
    render(<Navbar />);
    const header = screen.getByRole("banner");
    expect(header).toHaveClass("bg-page");
    expect(header.className).not.toMatch(/bg-\S+\/\d+|backdrop|glass/);
  });

  it("names a rung on the layering ladder instead of a bare z-index", () => {
    render(<Navbar />);
    expect(screen.getByRole("banner").className).toContain(
      "z-[var(--z-header)]",
    );
  });

  it("marks the current page", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Company Brain" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Security" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("opens the mobile menu with every main and secondary link", async () => {
    const user = userEvent.setup();
    render(<Navbar cta={{ label: "Get early access", href: "/#waitlist" }} />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));

    const menu = screen.getByRole("dialog", { name: "Navigation" });
    const hrefs = [...menu.querySelectorAll("a")].map((a) =>
      a.getAttribute("href"),
    );
    expect(hrefs).toEqual([
      "/hr-payroll",
      "/company-brain",
      "/security",
      "/about",
      "/#waitlist",
      "/vision",
      "/contact",
    ]);
  });
});
