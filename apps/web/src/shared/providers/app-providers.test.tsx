import { screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { renderWithProviders } from "@/test/test-utils";

test("app providers render children and global toaster region", () => {
  renderWithProviders(<div>Provider child</div>);

  expect(screen.getByText("Provider child")).toBeInTheDocument();
  expect(screen.getByLabelText("Notifications alt+T")).toBeInTheDocument();
});
