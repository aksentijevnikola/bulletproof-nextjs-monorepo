import { expect, test, vi } from "vitest";

import { createQueryClient } from "./get-query-client";

test("reports query errors through the global async error callback", async () => {
  const onAsyncError = vi.fn();
  const error = new Error("Query failed");
  const queryClient = createQueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
    onAsyncError,
  });

  await expect(
    queryClient.fetchQuery({
      queryKey: ["users"],
      queryFn: async () => {
        throw error;
      },
    }),
  ).rejects.toThrow("Query failed");

  expect(onAsyncError).toHaveBeenCalledWith({
    error,
    queryKey: ["users"],
    source: "query",
  });
});

test("reports mutation errors through the global async error callback", async () => {
  const onAsyncError = vi.fn();
  const error = new Error("Mutation failed");
  const queryClient = createQueryClient({ onAsyncError });
  const mutation = queryClient.getMutationCache().build(queryClient, {
    mutationKey: ["login"],
    mutationFn: async () => {
      throw error;
    },
  });

  await expect(mutation.execute(undefined)).rejects.toThrow("Mutation failed");

  expect(onAsyncError).toHaveBeenCalledWith({
    error,
    mutationKey: ["login"],
    source: "mutation",
  });
});
