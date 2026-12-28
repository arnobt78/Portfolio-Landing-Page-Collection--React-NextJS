// @vitest-environment jsdom
import React from "react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Contact from "../sections/Contact";

vi.mock("../components/ParticlesBackground.jsx", () => ({ default: () => null }));
vi.mock("framer-motion", async () => {
  const React = await import("react");
  return { motion: new Proxy({}, { get: (_, tag) => ({ initial: _initial, whileInView: _whileInView, whileHover: _whileHover, whileTap: _whileTap, transition: _transition, animate: _animate, ...props }) => React.createElement(tag, props) }) };
});
afterEach(() => { cleanup(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
function fill(service = "Others") {
  fireEvent.change(screen.getByLabelText(/^Name/), { target: { value: "Alex" } });
  fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: "alex@example.com" } });
  fireEvent.change(screen.getByLabelText(/^Service Needed/), { target: { value: service } });
  fireEvent.change(screen.getByLabelText(/^Idea/), { target: { value: "Project idea" } });
}
const submit = () => fireEvent.submit(screen.getByRole("button", { name: /Send Message/ }).closest("form"));
it("remains a local-only demo even with legacy provider settings", () => {
  for (const key of ["VITE_SERVICE_ID", "VITE_TEMPLATE_ID", "VITE_PUBLIC_KEY"]) vi.stubEnv(key, "legacy-value");
  const fetchSpy = vi.fn(); vi.stubGlobal("fetch", fetchSpy);
  render(<Contact />); fill(); submit();
  expect(screen.getByRole("status").textContent).toContain("not sent or stored");
  expect(screen.getByLabelText(/^Idea/).value).toBe("Project idea");
  expect(fetchSpy).not.toHaveBeenCalled();
});
it("retains budget validation and clears a hidden budget", () => {
  render(<Contact />); fill("Web Development"); submit();
  expect(screen.getByLabelText(/^Budget/).getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByLabelText(/^Budget/).getAttribute("aria-describedby")).toBe("budget-error");
  fireEvent.change(screen.getByLabelText(/^Budget/), { target: { value: "500" } });
  fireEvent.change(screen.getByLabelText(/^Service Needed/), { target: { value: "Others" } });
  expect(screen.queryByLabelText(/^Budget/)).toBeNull();
  submit(); expect(screen.getByRole("status").textContent).toContain("not sent or stored");
});
