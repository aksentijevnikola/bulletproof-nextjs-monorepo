import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { Button } from "./button";

test("button renders and handles click", async () => {
  const user = userEvent.setup();
  const handleClick = vi.fn();

  render(<Button onClick={handleClick}>Save</Button>);

  await user.click(screen.getByRole("button", { name: "Save" }));

  expect(handleClick).toHaveBeenCalledTimes(1);
});
