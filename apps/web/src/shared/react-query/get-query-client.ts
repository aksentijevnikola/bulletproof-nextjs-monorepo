import {
  MutationCache,
  QueryCache,
  QueryClient,
  type QueryClientConfig,
} from "@tanstack/react-query";

export type AsyncErrorReport = {
  error: unknown;
  mutationKey?: readonly unknown[];
  queryKey?: readonly unknown[];
  source: "mutation" | "query";
};

export type CreateQueryClientConfig = QueryClientConfig & {
  onAsyncError?: (report: AsyncErrorReport) => void;
};

export function createQueryClient(config?: CreateQueryClientConfig) {
  const { onAsyncError, ...queryClientConfig } = config ?? {};

  return new QueryClient({
    ...queryClientConfig,
    mutationCache:
      queryClientConfig.mutationCache ??
      new MutationCache({
        onError: (error, _variables, _onMutateResult, mutation) => {
          const { mutationKey } = mutation.options;

          onAsyncError?.({
            error,
            ...(mutationKey ? { mutationKey } : {}),
            source: "mutation",
          });
        },
      }),
    queryCache:
      queryClientConfig.queryCache ??
      new QueryCache({
        onError: (error, query) => {
          onAsyncError?.({
            error,
            queryKey: query.queryKey,
            source: "query",
          });
        },
      }),
    defaultOptions: {
      ...queryClientConfig.defaultOptions,
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
        ...queryClientConfig.defaultOptions?.queries,
        staleTime: 30_000,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
  if (typeof window === "undefined") {
    return createQueryClient();
  }

  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}
