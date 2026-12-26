import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Toolbar from "./Toolbar";

describe("Toolbar", () => {
  it("renders the Widgets button", () => {
    render(<Toolbar />);

    expect(
      screen.getByRole("button", { name: /^widgets$/i }),
    ).toBeInTheDocument();
  });
  it("renders the Environment button", () => {
    render(<Toolbar />);

    expect(
      screen.getByRole("button", { name: /^Environment$/i }),
    ).toBeInTheDocument();
  });
  it("calls onWidgetsClick when the Widgets butto is clicked", async () => {
    const user = userEvent.setup();
    const onWidgetsClick = vi.fn();

    render(<Toolbar onWidgetsClick={onWidgetsClick} />);

    await user.click(screen.getByRole("button", { name: "Widgets" }));
    expect(onWidgetsClick).toHaveBeenCalledTimes(1);
  });
});
