import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import StatsDashboard from "./StatsDashboard";

afterEach(cleanup);

describe("demo and live statistics", () => {
  it("does not render third-party images until live mode is selected, and falls back on failure", () => {
    const { container } = render(<StatsDashboard statsBase="https://stats.example.test" streakBase="https://streak.example.test" />);
    expect(container.querySelectorAll("img")).toHaveLength(0);
    expect(screen.getByText(/illustrative demo data/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /show live github statistics/i }));
    expect(container.querySelectorAll("img")).toHaveLength(4);
    fireEvent.error(screen.getByAltText("Live GitHub top languages"));
    expect(screen.getByRole("status").textContent).toMatch(/live data unavailable/i);
    expect(screen.getByText("A sample toolkit")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /show demo statistics/i }));
    expect(container.querySelectorAll("img")).toHaveLength(0);
  });
});
