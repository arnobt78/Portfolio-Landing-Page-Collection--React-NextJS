// @vitest-environment jsdom
import React from "react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Contact from "../components/Contact";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("reports a local-only demo even when legacy email settings exist", () => {
  vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "legacy-service");
  vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "legacy-template");
  vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "legacy-public-key");
  const fetchSpy = vi.fn();
  vi.stubGlobal("fetch", fetchSpy);
  render(<Contact />);
  fireEvent.change(screen.getByLabelText("Name"), {
    target: { value: "Alex" },
  });
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "alex@example.com" },
  });
  fireEvent.change(screen.getByLabelText("What are you imagining?"), {
    target: { value: "Hello" },
  });
  fireEvent.submit(
    screen.getByRole("button", { name: /send a note/i }).closest("form"),
  );
  expect(screen.getByRole("status").textContent).toContain(
    "not sent or stored",
  );
  expect(screen.getByLabelText("What are you imagining?").value).toBe("Hello");
  expect(fetchSpy).not.toHaveBeenCalled();
});
