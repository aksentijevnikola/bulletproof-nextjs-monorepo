import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { LoginForm } from "@/features/auth/components/login-form";
import { renderWithProviders } from "@/test/test-utils";

test("login form validates invalid email and password", async () => {
  const user = userEvent.setup();

  renderWithProviders(<LoginForm />);

  await user.type(screen.getByLabelText("Email"), "invalid-email");
  await user.type(screen.getByLabelText("Password"), "short");
  await user.click(screen.getByRole("button", { name: "Sign in" }));

  expect(await screen.findByText("Enter a valid email address.")).toBeInTheDocument();
  expect(screen.getByText("Password must be at least 8 characters.")).toBeInTheDocument();
});
