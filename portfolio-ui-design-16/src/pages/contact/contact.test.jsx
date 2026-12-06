import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ContactUs } from "./index";

const mocks = vi.hoisted(() => ({
  send: vi.fn(),
  config: {
    YOUR_EMAIL: "demo@example.com",
    YOUR_SERVICE_ID: "service_example",
    YOUR_TEMPLATE_ID: "template_example",
    YOUR_USER_ID: "public_example",
    description: "Demo contact",
  },
}));

vi.mock("@emailjs/browser", () => ({ default: { send: mocks.send } }));
vi.mock("../../content_option", () => ({ meta: { title: "Demo", description: "Demo" }, contactConfig: mocks.config }));
vi.mock("react-helmet-async", () => ({ Helmet: () => null, HelmetProvider: ({ children }) => children }));

beforeEach(() => {
  mocks.send.mockReset();
  Object.assign(mocks.config, {
    YOUR_SERVICE_ID: "service_example", YOUR_TEMPLATE_ID: "template_example", YOUR_USER_ID: "public_example",
  });
});
afterEach(cleanup);

function fillAndSubmit() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Alex" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "alex@example.com" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello there" } });
  const form = screen.getByLabelText("Name").closest("form");
  fireEvent.submit(form);
  return form;
}

describe("contact form", () => {
  it("preserves input and does not send with placeholder configuration", () => {
    mocks.config.YOUR_SERVICE_ID = "service_id";
    render(<ContactUs />);
    fillAndSubmit();
    expect(mocks.send).not.toHaveBeenCalled();
    expect(screen.getByRole("alert").textContent).toMatch(/not sent or stored/i);
    expect(screen.getByLabelText("Message").value).toBe("Hello there");
  });

  it("retains all fields and re-enables submission on failure", async () => {
    mocks.send.mockRejectedValueOnce(new Error("provider detail"));
    render(<ContactUs />);
    fillAndSubmit();
    await screen.findByRole("alert");
    expect(screen.getByRole("alert").textContent).toMatch(/unable to send/i);
    expect(screen.getByRole("alert").textContent).not.toContain("provider detail");
    expect(screen.getByLabelText("Name").value).toBe("Alex");
    expect(screen.getByLabelText("Email").value).toBe("alex@example.com");
    expect(screen.getByLabelText("Message").value).toBe("Hello there");
    expect(screen.getByRole("button", { name: "Send" }).disabled).toBe(false);
  });

  it("guards repeat submissions while sending and clears the form only after success", async () => {
    let resolveSend;
    mocks.send.mockReturnValueOnce(new Promise((resolve) => { resolveSend = resolve; }));
    render(<ContactUs />);
    const form = fillAndSubmit();
    fireEvent.submit(form);
    expect(mocks.send).toHaveBeenCalledTimes(1);
    expect(mocks.send).toHaveBeenCalledWith("service_example", "template_example", {
      from_name: "alex@example.com", user_name: "Alex", to_name: "demo@example.com", message: "Hello there",
    }, { publicKey: "public_example" });
    expect(screen.getByLabelText("Message").matches(":disabled")).toBe(true);
    expect(screen.getByLabelText("Message").value).toBe("Hello there");
    await act(async () => { resolveSend({ status: 200 }); });
    await waitFor(() => expect(screen.getByRole("alert").textContent).toMatch(/thank you/i));
    expect(screen.getByLabelText("Name").value).toBe("");
    expect(screen.getByLabelText("Message").value).toBe("");
    expect(screen.getByRole("button", { name: "Send" }).disabled).toBe(false);
  });
});
