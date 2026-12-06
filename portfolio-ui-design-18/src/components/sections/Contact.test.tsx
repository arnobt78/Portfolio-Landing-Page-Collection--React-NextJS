import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ContactSection } from "./Contact";

vi.mock("framer-motion", () => ({
  motion: { div: ({ children, className }: { children?: ReactNode; className?: string }) => <div className={className}>{children}</div> },
}));
vi.mock("@/components/ui/SectionHeading", () => ({
  SectionHeading: ({ title }: { title: string }) => <h2>{title}</h2>,
}));

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_KEY", "test-public-key");
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function fillForm() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Alex" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "alex@example.com" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello there" } });
  return screen.getByRole("button", { name: /send message/i }).closest("form")!;
}

describe("contact form", () => {
  it("preserves the draft and does not send when configuration is missing", () => {
    vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_KEY", "");
    const send = vi.fn();
    vi.stubGlobal("fetch", send);
    render(<ContactSection />);
    fireEvent.submit(fillForm());
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByRole("status").textContent).toMatch(/demo only.*not sent or stored/i);
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("Hello there");
  });

  it("prevents duplicate submits and preserves edits made while sending", async () => {
    let resolveSend!: (response: Response) => void;
    const send = vi.fn(() => new Promise<Response>((resolve) => { resolveSend = resolve; }));
    vi.stubGlobal("fetch", send);
    render(<ContactSection />);
    const form = fillForm();
    fireEvent.submit(form);
    fireEvent.submit(form);
    expect(send).toHaveBeenCalledTimes(1);
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "New draft" } });
    await act(async () => { resolveSend({ ok: true, json: async () => ({ success: true }) } as Response); });
    expect(screen.getByRole("status").textContent).toMatch(/message sent/i);
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("New draft");
  });

  it("retains the draft when an HTTP response fails even if its body says success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, json: async () => ({ success: true }) }));
    render(<ContactSection />);
    fireEvent.submit(fillForm());
    await waitFor(() => expect(screen.getByRole("alert").textContent).toMatch(/failed/i));
    expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("Alex");
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("Hello there");
    expect((screen.getByRole("button", { name: /send message/i }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("clears an unchanged draft only after a successful response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
    render(<ContactSection />);
    fireEvent.submit(fillForm());
    await waitFor(() => expect(screen.getByRole("status").textContent).toMatch(/message sent/i));
    expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("");
  });

  it("unlocks a stalled request without retrying or discarding the draft", async () => {
    vi.useFakeTimers();
    const send = vi.fn((_url: string, options: RequestInit) => new Promise((_resolve, reject) => {
      options.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    }));
    vi.stubGlobal("fetch", send);
    render(<ContactSection />);
    fireEvent.submit(fillForm());
    await act(async () => { await vi.advanceTimersByTimeAsync(15000); });
    expect(send).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("alert").textContent).toMatch(/may have been sent/i);
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).value).toBe("Hello there");
    expect((screen.getByRole("button", { name: /send message/i }) as HTMLButtonElement).disabled).toBe(false);
  });
});
