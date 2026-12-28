import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Contact } from "./Contact";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test("contact remains a local demo even when an endpoint is configured", async () => {
  vi.stubEnv("VITE_CONTACT_API_URL", "https://example.test/contact");
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  render(<Contact />);
  expect(screen.getByText(/demo form: messages are not sent or stored/i)).toBeInTheDocument();
  for (const [name, value] of [["First Name", "Alex"], ["Last Name", "Example"], ["Email Address", "alex@example.com"], ["Message", "Hello"]]) {
    fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } });
  }
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(screen.getByRole("status")).toHaveTextContent(/not sent or stored/i);
  expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue("Hello");
  expect(request).not.toHaveBeenCalled();
});

test("contact requires valid form fields", async () => {
  render(<Contact />);
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  const email = screen.getByRole("textbox", { name: "Email Address" });
  fireEvent.change(email, { target: { value: "not-an-email" } });
  expect(email).toBeInvalid();
});
