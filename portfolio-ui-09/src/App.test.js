import { render, screen } from "@testing-library/react";
import App from "./App";

// Smoke test: Contact section "Get In Touch" heading is present when App renders.
test("renders contact heading", () => {
  render(<App />);
  const headingElement = screen.getByRole("heading", { name: /get in touch/i });
  expect(headingElement).toBeInTheDocument();
});

test("concept reel moves forward and backward", async () => {
  const { default: userEvent } = await import("@testing-library/user-event");
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByAltText(/artwork for NOVA/i)).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /next concept/i }));
  expect(screen.getByAltText(/artwork for PULSE/i)).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /previous concept/i }));
  expect(screen.getByAltText(/artwork for NOVA/i)).toBeInTheDocument();
});

test("pause motion switches the animated sticker to a still and can resume", async () => {
  const { default: userEvent } = await import("@testing-library/user-event");
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  try {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const sticker = container.querySelector(".tiny-status img");
    expect(sticker).toHaveAttribute("src", "/media/desktop-sticker.gif");
    const pause = screen.getByRole("button", { name: /pause motion/i });
    await user.click(pause);
    expect(sticker).toHaveAttribute("src", "/media/desktop-friend.jpg");
    expect(screen.getByRole("button", { name: /resume motion/i })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: /resume motion/i }));
    expect(sticker).toHaveAttribute("src", "/media/desktop-sticker.gif");
  } finally {
    vi.unstubAllGlobals();
  }
});
