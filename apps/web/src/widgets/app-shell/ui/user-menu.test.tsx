import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { renderWithProviders } from "@/test/test-utils";

import { UserMenu } from "./user-menu";

test("offers only implemented account destinations", async () => {
  const user = userEvent.setup();

  renderWithProviders(<UserMenu />);
  await user.click(screen.getByRole("button", { name: "Account" }));

  expect(screen.getByRole("menuitem", { name: "Account settings" })).toHaveAttribute(
    "href",
    "/settings",
  );
  expect(screen.queryByText("Profile")).not.toBeInTheDocument();
});
