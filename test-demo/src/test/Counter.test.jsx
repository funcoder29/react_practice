import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "../components/Counter";

describe("Counter", () => {
  test("renders initial count as 0", () => {
    render(<Counter />);

    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });

  test("increments count when button is clicked", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    await user.click(screen.getByRole("button", { name: "Increment" }));

    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });

  test("decrements count when button is clicked", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    await user.click(screen.getByRole("button", { name: "Decrement" }));

    expect(screen.getByText("Count: -1")).toBeInTheDocument();
  });

  test("increments and decrements correctly", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    await user.click(screen.getByRole("button", { name: "Increment" }));

    await user.click(screen.getByRole("button", { name: "Increment" }));

    await user.click(screen.getByRole("button", { name: "Decrement" }));

    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });
});
