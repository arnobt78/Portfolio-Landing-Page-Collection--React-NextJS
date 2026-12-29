import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import Form from "./Form";

vi.mock("sonner", () => ({ Toaster: () => null, toast: { info: vi.fn() } }));
vi.mock("framer-motion", async () => {
  const React = await import("react");
  const element = (tag) => function MockMotion({ variants, initial, animate, transition, ...props }) {
    return React.createElement(tag, props);
  };
  return { motion: { form: element("form"), input: element("input"), textarea: element("textarea") } };
});

afterEach(() => { cleanup(); vi.clearAllMocks(); vi.unstubAllGlobals(); });

describe("showcase contact form", () => {
  it("shows linked validation errors and does not submit invalid input", async () => {
    render(<Form />);
    fireEvent.click(screen.getByRole("button", { name: /cast your message/i }));
    await waitFor(() => expect(screen.getAllByRole("alert")).toHaveLength(3));
    expect(screen.getByLabelText("Name").getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByLabelText("Name").getAttribute("aria-describedby")).toBe("contact-name-error");
    expect(toast.info).not.toHaveBeenCalled();
  });

  it("reports demo-only behavior for valid input without sending a request", async () => {
    const send = vi.fn();
    vi.stubGlobal("fetch", send);
    render(<Form />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Alex" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "alex@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "A".repeat(50) } });
    fireEvent.click(screen.getByRole("button", { name: /cast your message/i }));
    await waitFor(() => expect(toast.info).toHaveBeenCalledOnce());
    expect(toast.info.mock.calls[0][0]).toMatch(/demo-only/i);
    expect(send).not.toHaveBeenCalled();
  });
});
