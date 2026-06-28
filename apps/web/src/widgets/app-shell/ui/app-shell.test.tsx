import { screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderWithProviders } from "@/test/test-utils";
import { AppShell } from "@/widgets/app-shell";

test("app shell renders navigation links", () => {
  renderWithProviders(
    <AppShell>
      <h1>Shell content</h1>
    </AppShell>,
  );

  expect(screen.getByRole("link", { name: /dashboard/i })).toHaveAttribute("href", "/dashboard");
  expect(screen.getByRole("link", { name: /settings/i })).toHaveAttribute("href", "/settings");
  expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  expect(screen.getByRole("button", { name: "Account" })).toBeInTheDocument();
  expect(screen.getByText("Shell content")).toBeInTheDocument();
});
