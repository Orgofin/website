import { readFileSync } from "node:fs";

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Logo } from "./Logo";
import { KOLAM_LINE, WORDMARK } from "./logo-art";

describe("Logo", () => {
  it("is named for screen readers, since its letters are drawn", () => {
    render(<Logo />);
    expect(screen.getByRole("img", { name: "Orgofin" })).toBeInTheDocument();
  });

  it("moves only where asked", () => {
    const { container, rerender } = render(<Logo />);
    expect(container.querySelector(".animate-logo-draw")).toBeNull();
    rerender(<Logo drawn />);
    expect(container.querySelector(".animate-logo-draw")).not.toBeNull();
  });

  it("matches the files handed to designers and printers", () => {
    const file = (name: string) =>
      readFileSync(`docs/brand/kolam/${name}.svg`, "utf8");
    expect(file("mark")).toContain(KOLAM_LINE);
    expect(file("lockup")).toContain(KOLAM_LINE);
    expect(file("lockup")).toContain(WORDMARK);
  });
});
