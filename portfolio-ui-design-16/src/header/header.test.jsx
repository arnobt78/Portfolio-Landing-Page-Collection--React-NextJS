import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Headermain from "./index";

beforeEach(() => localStorage.clear());
afterEach(() => { cleanup(); document.body.classList.remove("ovhidden"); });

describe("header controls", () => {
  it("closes the menu on Escape, restores focus and releases scroll lock", () => {
    render(<MemoryRouter><Headermain /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(document.body.classList.contains("ovhidden")).toBe(true);
    fireEvent.keyDown(window, { key: "Escape" });
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(toggle);
    expect(document.body.classList.contains("ovhidden")).toBe(false);
  });

  it("switches theme and preserves the selection across remounts", () => {
    const view = render(<MemoryRouter><Headermain /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    view.unmount();
    render(<MemoryRouter><Headermain /></MemoryRouter>);
    expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeTruthy();
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });
});
