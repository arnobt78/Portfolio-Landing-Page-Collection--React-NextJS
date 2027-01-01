import React from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import ViewportReveal from "./ViewportReveal";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); delete HTMLElement.prototype.animate; });

it("replays after leaving and keeps focused content visible", () => {
  let notify;
  vi.stubGlobal("IntersectionObserver", class { constructor(cb) { notify = cb; } observe() {} disconnect() {} });
  const cancel = vi.fn();
  const animate = vi.fn(() => ({ cancel }));
  Object.defineProperty(HTMLElement.prototype, "animate", { configurable: true, value: animate });
  render(<ViewportReveal><button>Open</button></ViewportReveal>);
  notify([{ isIntersecting: true, intersectionRatio: 1 }]);
  expect(animate).toHaveBeenCalledTimes(2);
  const button = screen.getByRole("button");
  act(() => button.focus());
  expect(cancel).toHaveBeenCalledTimes(2);
  notify([{ isIntersecting: false, intersectionRatio: 0 }]);
  notify([{ isIntersecting: true, intersectionRatio: 1 }]);
  expect(animate).toHaveBeenCalledTimes(2);
  act(() => button.blur());
  notify([{ isIntersecting: true, intersectionRatio: 0.04 }]);
  expect(animate).toHaveBeenCalledTimes(3);
  notify([{ isIntersecting: false, intersectionRatio: 0 }]);
  notify([{ isIntersecting: true, intersectionRatio: 1 }]);
  expect(animate).toHaveBeenCalledTimes(5);
});

it("keeps content static when reduced motion is requested", () => {
  let notify;
  vi.stubGlobal("IntersectionObserver", class { constructor(cb) { notify = cb; } observe() {} disconnect() {} });
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  const animate = vi.fn();
  Object.defineProperty(HTMLElement.prototype, "animate", { configurable: true, value: animate });
  render(<ViewportReveal><span>Visible</span></ViewportReveal>);
  notify([{ isIntersecting: true, intersectionRatio: 1 }]);
  expect(animate).not.toHaveBeenCalled();
});
