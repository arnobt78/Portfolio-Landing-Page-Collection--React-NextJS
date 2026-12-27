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
