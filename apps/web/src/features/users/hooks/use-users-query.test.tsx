import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { expect, test, vi } from "vitest";

import { useUsersQuery } from "./use-users-query";

test("passes TanStack Query cancellation to the users request", async () => {
  let requestSignal: AbortSignal | null | undefined;
  const fetchRequest = vi.spyOn(globalThis, "fetch").mockImplementation((_input, init) => {
    requestSignal = init?.signal;
    return new Promise((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => reject(init.signal?.reason), { once: true });
    });
  });
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  renderHook(() => useUsersQuery(), { wrapper });

  await waitFor(() => expect(fetchRequest).toHaveBeenCalledOnce());
  await queryClient.cancelQueries({ queryKey: ["users"] });

  expect(requestSignal?.aborted).toBe(true);
});
