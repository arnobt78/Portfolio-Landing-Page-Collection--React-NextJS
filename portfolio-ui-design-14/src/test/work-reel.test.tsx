// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import Work from "../components/Work";

vi.mock("@gsap/react", () => ({ useGSAP: vi.fn() }));
vi.mock("gsap", () => ({ default: { registerPlugin: vi.fn() } }));
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: {} }));

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("pauses for hover, focus and manual control and responds to reduced motion", () => {
  let preferenceChange: (() => void) | undefined;
  const query = { matches: false, addEventListener: vi.fn((_: string, cb: () => void) => { preferenceChange = cb; }), removeEventListener: vi.fn() };
  vi.stubGlobal("matchMedia", () => query);
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ width: 1200 } as DOMRect);
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.stubGlobal("IntersectionObserver", class { constructor(cb: IntersectionObserverCallback) { cb([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver); } observe() {} disconnect() {} });
  const { container, unmount } = render(<Work />);
  const track = container.querySelector(".work-track") as HTMLElement;
  const firstCard = container.querySelector(".work-box") as HTMLElement;
  const viewport = screen.getByLabelText(/Concept project reel/);
  expect(track.style.animationPlayState).toBe("running");
  fireEvent.pointerEnter(firstCard, { pointerType: "mouse" });
  expect(track.style.animationPlayState).toBe("paused");
  fireEvent.pointerLeave(firstCard, { pointerType: "mouse" });
  expect(track.style.animationPlayState).toBe("running");
  fireEvent.focus(viewport);
  expect(track.style.animationPlayState).toBe("paused");
  fireEvent.blur(viewport);
  expect(track.style.animationPlayState).toBe("running");
  const pauseButton = screen.getByRole("button", { name: "Pause reel" });
  fireEvent.focus(pauseButton);
  expect(track.style.animationPlayState).toBe("paused");
  fireEvent.click(pauseButton);
  expect(track.style.animationPlayState).toBe("paused");
  fireEvent.click(screen.getByRole("button", { name: "Resume reel" }));
  expect(track.style.animationPlayState).toBe("running");
  expect(container.querySelectorAll('.work-cycle[aria-hidden="true"]').length).toBeGreaterThan(0);
  act(() => { query.matches = true; preferenceChange?.(); });
  expect(track.style.animationPlayState).toBe("paused");
  expect(screen.queryByRole("button", { name: "Pause reel" })).toBeNull();
  unmount();
  expect(query.removeEventListener).toHaveBeenCalled();
});
