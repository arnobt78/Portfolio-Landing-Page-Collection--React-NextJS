// @vitest-environment jsdom
import React from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import App from "../App";

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("navigates concept studies in both directions", () => {
  render(<App />);
  const viewer = screen
    .getByRole("button", { name: "Next concept" })
    .closest(".viewer");
  expect(within(viewer).getByText("FORM STUDY")).toBeTruthy();
  fireEvent.click(within(viewer).getByRole("button", { name: "Next concept" }));
  expect(within(viewer).getByText("COMMON PLACE")).toBeTruthy();
  fireEvent.click(
    within(viewer).getByRole("button", { name: "Previous concept" }),
  );
  expect(within(viewer).getByText("FORM STUDY")).toBeTruthy();
});

it("exposes functional navigation and honours reduced motion", () => {
  render(<App />);
  const menu = screen.getByRole("button", { name: "Open menu" });
  fireEvent.click(menu);
  expect(menu.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByRole("link", { name: "Work" }).getAttribute("href")).toBe(
    "#works",
  );
  fireEvent.click(screen.getByRole("link", { name: "Work" }));
  expect(menu.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("button", { name: "Pause motion" })).toBeNull();
});

it("updates motion when the data-saver preference changes", () => {
  const connection = new EventTarget();
  connection.saveData = false;
  Object.defineProperty(navigator, "connection", {
    value: connection,
    configurable: true,
  });
  window.matchMedia.mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
  try {
    render(<App />);
    expect(screen.getByRole("button", { name: "Pause motion" })).toBeTruthy();
    act(() => {
      connection.saveData = true;
      connection.dispatchEvent(new Event("change"));
    });
    expect(screen.queryByRole("button", { name: "Pause motion" })).toBeNull();
    act(() => {
      connection.saveData = false;
      connection.dispatchEvent(new Event("change"));
    });
    expect(screen.getByRole("button", { name: "Pause motion" })).toBeTruthy();
  } finally {
    delete navigator.connection;
  }
});
