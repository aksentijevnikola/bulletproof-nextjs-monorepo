import { screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { UserCard } from "@/entities/user";
import { renderWithProviders } from "@/test/test-utils";

test("user card renders user data", () => {
  renderWithProviders(
    <UserCard
      user={{
        id: "1",
        name: "Example User",
        email: "user@example.com",
      }}
    />,
  );

  expect(screen.getByText("Example User")).toBeInTheDocument();
  expect(screen.getByText("user@example.com")).toBeInTheDocument();
});
