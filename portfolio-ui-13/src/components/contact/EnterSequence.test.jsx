import React from "react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import EnterSequence from "./EnterSequence";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks(); delete HTMLElement.prototype.animate; });

it("cancels a delayed field entrance when the field receives focus", () => {
  let notify;
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback) { notify = callback; }
    observe() {}
    disconnect() {}
  });
  const cancel = vi.fn();
  Object.defineProperty(HTMLElement.prototype, "animate", { configurable: true, value: () => ({ cancel }) });
  render(<EnterSequence><input aria-label="Example field" /></EnterSequence>);
  notify([{ isIntersecting: true }]);
  fireEvent.focusIn(screen.getByLabelText("Example field"));
  expect(cancel).toHaveBeenCalledOnce();
});
