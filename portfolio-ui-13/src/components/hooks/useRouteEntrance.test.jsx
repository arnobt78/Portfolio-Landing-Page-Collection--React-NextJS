import React from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import useRouteEntrance from "./useRouteEntrance";

const route = vi.hoisted(() => ({ value: "/about" }));
vi.mock("next/navigation", () => ({ usePathname: () => route.value }));
function Control() { const ref = useRouteEntrance(); return <button ref={ref}>Home</button>; }
afterEach(() => { cleanup(); vi.unstubAllGlobals(); delete HTMLElement.prototype.animate; route.value = "/about"; });

it("replays across routes without remounting or hiding a focused control", () => {
  const cancel = vi.fn();
  const animate = vi.fn(() => ({ cancel }));
  Object.defineProperty(HTMLElement.prototype, "animate", { configurable: true, value: animate });
  const view = render(<Control />);
  const button = screen.getByRole("button");
  expect(animate).toHaveBeenCalledTimes(1);
  act(() => button.focus());
  route.value = "/projects";
  view.rerender(<Control />);
  expect(screen.getByRole("button")).toBe(button);
  expect(document.activeElement).toBe(button);
  expect(animate).toHaveBeenCalledTimes(1);
  act(() => button.blur());
  route.value = "/contact";
  view.rerender(<Control />);
  expect(animate).toHaveBeenCalledTimes(2);
});
