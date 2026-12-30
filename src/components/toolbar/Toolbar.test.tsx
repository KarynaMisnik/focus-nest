import { describe, it, expect } from "vitest";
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
  it("opens and closes the widget menu", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<Toolbar />);

    // Act
    await user.click(screen.getByRole("button", { name: "Widgets" }));

    // Assert
    expect(
      screen.getByRole("button", { name: "To-Do List" }),
    ).toBeInTheDocument();

    // Act
    await user.click(screen.getByRole("button", { name: "Widgets" }));

    // Assert
    expect(
      screen.queryByRole("button", { name: "To-Do List" }),
    ).not.toBeInTheDocument();
  });
});
