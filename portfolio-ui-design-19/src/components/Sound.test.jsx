import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import Sound from "./Sound";

vi.mock("framer-motion", async () => {
  const React = await import("react");
  return { motion: { button: ({ initial, animate, transition, ...props }) => React.createElement("button", props) } };
});

beforeEach(() => {
  localStorage.clear();
  const portal = document.createElement("div");
  portal.id = "my-modal";
  document.body.appendChild(portal);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
});
afterEach(() => {
  cleanup();
  document.getElementById("my-modal")?.remove();
  vi.restoreAllMocks();
});

describe("music consent", () => {
  it("stores refusal and does not ask again on remount", () => {
    const view = render(<Sound />);
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "No" }));
    expect(localStorage.getItem("musicConsent")).toBe("false");
    expect(screen.queryByRole("dialog")).toBeNull();
    view.unmount();
    render(<Sound />);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("declines on Escape and returns focus to the previous control", () => {
    const previous = document.createElement("button");
    document.body.appendChild(previous);
    previous.focus();
    render(<Sound />);
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Yes" }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(localStorage.getItem("musicConsent")).toBe("false");
    expect(document.activeElement).toBe(previous);
    previous.remove();
  });

  it.each(["Enter", " "])("plays once when the sound button is activated with %s after consent", (key) => {
    localStorage.setItem("musicConsent", "true");
    localStorage.setItem("consentTime", new Date().toISOString());
    render(<Sound />);
    const button = screen.getByRole("button", { name: "Play background music" });
    fireEvent.keyDown(button, { key });
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    fireEvent.click(button);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect(HTMLMediaElement.prototype.pause).not.toHaveBeenCalled();
  });

  it("lets the sound button handle a touch without a duplicate resume", () => {
    localStorage.setItem("musicConsent", "true");
    localStorage.setItem("consentTime", new Date().toISOString());
    render(<Sound />);
    const button = screen.getByRole("button", { name: "Play background music" });
    fireEvent.touchStart(button);
    fireEvent.touchEnd(button);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    fireEvent.click(button);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    fireEvent.click(document.body);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
  });

  it("still resumes once on a different user interaction", () => {
    localStorage.setItem("musicConsent", "true");
    localStorage.setItem("consentTime", new Date().toISOString());
    render(<Sound />);
    fireEvent.keyDown(document, { key: "Tab" });
    fireEvent.play(document.querySelector("audio"));
    fireEvent.click(document.body);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
  });

  it("retries on a later gesture after playback is rejected", async () => {
    localStorage.setItem("musicConsent", "true");
    localStorage.setItem("consentTime", new Date().toISOString());
    HTMLMediaElement.prototype.play.mockRejectedValueOnce(new Error("Not allowed"));
    render(<Sound />);
    fireEvent.keyDown(document, { key: "a" });
    await waitFor(() => expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1));
    fireEvent.click(document.body);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
  });
});
