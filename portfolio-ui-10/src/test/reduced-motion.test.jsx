// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, renderHook } from "@testing-library/react";
import useReducedMotionPreference from "../hooks/useReducedMotionPreference";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it("follows live reduced-motion changes and removes its listener", () => {
  let listener;
  const query = { matches: false, addEventListener: vi.fn((_, callback) => { listener = callback; }), removeEventListener: vi.fn() };
  vi.stubGlobal("matchMedia", () => query);
  const { result, unmount } = renderHook(() => useReducedMotionPreference());
  expect(result.current).toBe(false);
  act(() => { query.matches = true; listener(); });
  expect(result.current).toBe(true);
  act(() => { query.matches = false; listener(); });
  expect(result.current).toBe(false);
  unmount();
  expect(query.removeEventListener).toHaveBeenCalledWith("change", listener);
});
