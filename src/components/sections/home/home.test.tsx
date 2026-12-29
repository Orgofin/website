import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { MondayMorning, TellItOnce } from "@/components/sections/home";

describe("TellItOnce", () => {
  it("shows the records for whichever event is chosen", async () => {
    const user = userEvent.setup();
    render(<TellItOnce />);
    expect(
      screen.getByRole("heading", { name: "Offer letter" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Someone leaves" }));
    expect(
      screen.getByRole("heading", { name: "Resignation" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Offer letter" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Someone leaves: 5 records follow.",
    );
  });

  it("says planned only where unbuilt products appear", async () => {
    const user = userEvent.setup();
    render(<TellItOnce />);
    expect(screen.queryByText(/planned/)).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "A customer signs" }));
    expect(screen.getByText("CRM and books: planned")).toBeInTheDocument();
  });
});

describe("MondayMorning", () => {
  it("waits for a person, and can be taken back", async () => {
    const user = userEvent.setup();
    render(<MondayMorning />);
    expect(screen.getAllByText("Waiting")).toHaveLength(3);

    await user.click(screen.getByRole("button", { name: "Approve" }));
    expect(screen.queryByText("Waiting")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Take it back" }));
    expect(screen.getAllByText("Waiting")).toHaveLength(3);
  });
});
