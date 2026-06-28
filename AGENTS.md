# AGENTS.md

## Project Role

This repository is the production-ready `bulletproof-nextjs-monorepo` Next.js Enterprise Application Shell.

Agents should behave like senior frontend/platform engineers: preserve strictness, keep diffs focused, and verify meaningful behavior before claiming completion.

## Source Of Truth Order

1. `AGENTS.md`
2. `docs/architecture.md`
3. `docs/conventions.md`
4. `docs/ai/*`
5. `.agents/skills/*`
6. `.codex/prompts/*`
7. package scripts and source files

## Core Stack

- Bun workspace monorepo
- Next.js App Router in `apps/web`
- React and TypeScript strict mode
- Turborepo task orchestration
- Biome
- Tailwind CSS v4
- shadcn/Radix-compatible primitives in `packages/ui`
- Platform `fetch` through `apps/web/src/shared/api`
- Server-first data access in `apps/web/src/server`
- TanStack React Query for interactive client-side server state
- React Hook Form and Zod
- Vitest, React Testing Library, MSW, and Playwright

## Working Rules

- Use Bun for dependency management and scripts.
- Use Biome for formatting, linting, and import organization.
- Do not introduce ESLint or Prettier unless explicitly requested.
- Do not introduce Redux.
- Do not introduce Zustand unless a real use case requires it.
- Do not add new production dependencies without explaining why.
- Prefer Server Components by default.
- Use Client Components only for interactivity, browser APIs, state, effects, event handlers, forms, React Query, or guarded PWA registration.
- Keep route files in `apps/web/src/app` thin.
- Put workflows in `apps/web/src/features`.
- Put domain nouns in `apps/web/src/entities`.
- Put composed page sections and app shell UI in `apps/web/src/widgets`.
- Put app-shared utilities, providers, env, routes, and fetch helpers in `apps/web/src/shared`.
- Put server-only DAL/services/actions/repositories/DTOs in `apps/web/src/server`.
- Put business-agnostic UI primitives in `packages/ui`.
- Do not put domain, feature, app-shell, or backend code in `packages/ui`.
- Do not use Axios for new code. Use `shared/api` fetch helpers and Zod validation at boundaries.
- Do not call internal Route Handlers from Server Components by default.
- Do not import `apps/web/src/server` from Client Components.
- Keep types strict and avoid `any`.
- Do not place secrets in the repository.
- Prefer readable code over clever abstractions.

## Import Boundaries

```txt
app -> widgets, features, entities, shared, server
widgets -> features, entities, shared
features -> entities, shared
entities -> shared
server -> entities, shared, packages
shared -> external libraries or shared only
packages -> must not import from apps/web
```

## Verification

Before finishing code changes, run:

```bash
bun run typecheck
bun run check
bun run test
bun run build
```

Run `bun run e2e` when route, layout, browser, PWA, or app-shell behavior changes. Run `bun run verify` before broad completion claims when feasible.

If a command cannot be run, explain why and state the remaining risk.

## Testing Expectations

- Add tests for new components, hooks, services, and utilities.
- Prefer user-facing behavior tests.
- Use `test` instead of `it`.
- Avoid implementation-detail assertions.
- Use MSW for API mocking.
- Do not overmock internal components.

## Pull Request Expectations

Every completed task should include a summary, files changed, verification commands run, and risks or follow-ups.
