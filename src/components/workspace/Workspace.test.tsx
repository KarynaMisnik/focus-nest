import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Workspace from "./Workspace";
import userEvent from "@testing-library/user-event";

describe("Widget management", () => {
  it("displays the Clock widget by default", () => {
    render(<Workspace />);

    expect(screen.getByText("Clock")).toBeInTheDocument();
  });

  it.each(["To-Do List", "Pomodoro", "Radio"])(
    "allows the user to add a widget",
    async (widgetName) => {
      const user = userEvent.setup();
      render(<Workspace />);

      await user.click(screen.getByRole("button", { name: "Widgets" }));

      await user.click(screen.getByRole("button", { name: widgetName }));

      expect(screen.getByText(widgetName)).toBeInTheDocument();
      expect(screen.getByText("Clock")).toBeInTheDocument();
    },
  );

  it("prevents duplicate widgets", async () => {
    const user = userEvent.setup();
    render(<Workspace />);
    await user.click(screen.getByRole("button", { name: "Widgets" }));
    await user.click(screen.getByRole("button", { name: "Clock" }));
    expect(screen.getAllByText("Clock")).toHaveLength(1);
  });

  it("allows the user to remove a widget", async () => {
    const user = userEvent.setup();
    render(<Workspace />);

    await user.click(screen.getByRole("button", { name: "Remove widget" }));
    expect(screen.queryByText("Clock")).not.toBeInTheDocument();
  });

  it("allows the user to re-add a removed widget", async () => {
    const user = userEvent.setup();
    render(<Workspace />);

    await user.click(screen.getByRole("button", { name: "Remove widget" }));

    expect(screen.queryByText("Clock")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Widgets" }));

    await user.click(screen.getByRole("button", { name: "Clock" }));

    expect(screen.getByText("Clock")).toBeInTheDocument();
  });
});
