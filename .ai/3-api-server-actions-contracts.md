# API, Server Logic, and Contracts

## Active data flows

The active client flow is:

```text
UserList -> useUsersQuery -> usersService -> fetchClient("/api/users")
-> GET Route Handler -> server service -> in-memory DAL -> users response schema
```

No active Server Component fetches data. For future first-render or protected data, call a server service
directly instead of fetching an internal Route Handler. Use a Route Handler when HTTP is the real boundary.

## Native fetch boundary

`apps/web/src/shared/api/fetch-client.ts` wraps native `fetch`. It:

- Accepts a request path and standard `RequestInit` options, including a caller-provided `signal`.
- JSON-serializes plain objects and arrays and sets `Content-Type` when absent.
- Preserves supported native `BodyInit` values.
- Returns `unknown` without a response schema.
- Parses empty responses and JSON through `parse-api-response.ts`.

It does not compose `API_BASE_URL`, impose a timeout, or create an `AbortController`. Callers own
cancellation and any deadline. Keep endpoint-specific calls in the owning feature or server service.

## Validation, errors, and contracts

Validate untrusted requests before business logic and validate external responses before use. Reuse
`packages/api-contracts` only for contracts shared across boundaries. Map internal values to safe DTOs
before returning them.

`ApiError` normalizes non-success HTTP responses, invalid success JSON, and response-schema failures.
Catch `unknown` only to recover, map an expected error, add safe context, or clean up; rethrow unexpected
errors. Do not expose secrets or raw internal error details.

The current handlers are read-only health and users GET endpoints. They have no request bodies or
authorization. Authentication is a demo login function plus unused session/permission types. There is no
real session loading, protected-route enforcement, middleware, proxy, or Server Action.

## TanStack Query

Use TanStack Query for interactive client-side remote state. The users feature exports the readonly
`["users"]` key. Include every result-changing input in future stable readonly keys and reuse the owning
feature's key or factory.

The active `QueryProvider` creates one `QueryClient` per mounted provider through lazy `useState`.
Shared defaults disable focus refetch, retry once, and keep results fresh for 30 seconds. Shared query and
mutation caches report errors through the notification adapter. `getQueryClient()` exists as unused
scaffolding; do not present it as the active lifecycle.

Render pending, error, empty, and success states. MSW mocks the HTTP boundary in tests; do not mock query
internals when an HTTP handler expresses the behavior.

## Missing API capabilities

- NOT PRESENT: Server Actions.
- NOT PRESENT: query hydration, dehydration, prefetching, pagination, or infinite queries.
- NOT PRESENT: active mutations, invalidation policy, optimistic updates, or rollback strategy.
- NOT PRESENT: upload, download, conflict, or rate-limit contracts.
- NOT PRESENT: generated API clients or API schema code generation.

Do not select these policies implicitly. Resolve the applicable decision in `.ai/README.md` before
establishing a repository-wide strategy.
