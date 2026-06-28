import { expect, test, vi } from "vitest";

import { getAsyncErrorMessage, getAsyncErrorTitle, notifyAsyncError } from "./async-error";

vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
  },
}));

test("maps async error titles by source", () => {
  expect(getAsyncErrorTitle("query")).toBe("Request failed");
  expect(getAsyncErrorTitle("mutation")).toBe("Update failed");
});

test("maps unknown async errors to stable messages", () => {
  expect(getAsyncErrorMessage(new Error("Network unavailable"))).toBe("Network unavailable");
  expect(getAsyncErrorMessage("Server unavailable")).toBe("Server unavailable");
  expect(getAsyncErrorMessage({})).toBe("An unexpected problem occurred. Please try again.");
});

test("sends async errors through sonner", async () => {
  const { toast } = await import("sonner");

  notifyAsyncError({ error: new Error("Nope"), source: "query" });

  expect(toast.error).toHaveBeenCalledWith("Request failed", {
    description: "Nope",
  });
});
