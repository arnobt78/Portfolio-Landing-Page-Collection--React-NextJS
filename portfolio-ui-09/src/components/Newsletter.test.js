import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MailchimpForm } from "./MailchimpForm";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test("newsletter remains a local demo even when provider values are configured", async () => {
  vi.stubEnv("VITE_MAILCHIMP_URL", "https://example.test/post");
  vi.stubEnv("VITE_MAILCHIMP_U", "user");
  vi.stubEnv("VITE_MAILCHIMP_ID", "id");
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  const { container } = render(<MailchimpForm />);
  expect(screen.getByText(/demo form: subscriptions are not submitted or stored/i)).toBeInTheDocument();
  const input = screen.getByRole("textbox", { name: /newsletter email/i });
  fireEvent.change(input, { target: { value: "visitor@example.com" } });
  await userEvent.click(screen.getByRole("button", { name: "Submit" }));
  expect(screen.getByRole("status")).toHaveTextContent(/not submitted or stored/i);
  expect(input).toHaveValue("visitor@example.com");
  expect(request).not.toHaveBeenCalled();
  expect(container.querySelector("script")).not.toBeInTheDocument();
});

test("newsletter requires a valid email address", async () => {
  render(<MailchimpForm />);
  const input = screen.getByRole("textbox", { name: /newsletter email/i });
  fireEvent.change(input, { target: { value: "invalid" } });
  expect(input).toBeInvalid();
  await userEvent.click(screen.getByRole("button", { name: "Submit" }));
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});
