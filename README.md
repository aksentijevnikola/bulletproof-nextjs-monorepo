# bulletproof-nextjs-monorepo

Production-ready Bun workspace monorepo for a Next.js App Router web application with server-first data access, typed fetch helpers, shared UI primitives, strict validation, modern testing, PWA baseline, and structured AI-agent guidance.

## Stack

- Next.js App Router and React
- TypeScript strict mode
- Bun workspaces and Turborepo task orchestration
- Biome for formatting, linting, import organization, and code quality checks
- Tailwind CSS v4 with shared `@repo/ui` primitives
- Platform `fetch` through `apps/web/src/shared/api`
- TanStack React Query for interactive client-side server state
- React Hook Form and Zod for forms and validation
- Vitest, React Testing Library, MSW, and Playwright

## Repository Layout

```txt
apps/web              Next.js App Router application
packages/ui          business-agnostic UI primitives and styles
packages/config      shared configuration entry points
packages/types       framework-independent shared types
packages/validation  shared Zod schemas
packages/api-contracts request/response DTO contracts
packages/test-utils  shared test helpers
docs                 architecture, conventions, testing, security, AI setup
```

## Getting Started

```bash
bun install
cp apps/web/.env.example apps/web/.env.local
bun run dev
```

Open `http://localhost:3000`. Replace placeholder values in `apps/web/.env.local` before using environment-dependent server code.

## Scripts

- `bun run dev`: start the web app locally.
- `bun run env:check`: validate required runtime environment variables.
- `bun run env:example:check`: validate `apps/web/.env.example` completeness.
- `bun run architecture:check`: enforce monorepo import boundaries.
- `bun run dependencies:check`: enforce dependency baseline and pinned versions.
- `bun run typecheck`: run TypeScript across the workspace.
- `bun run check`: run Biome formatting, linting, and import checks.
- `bun run test`: run Vitest across workspace packages.
- `bun run build`: run the production web build.
- `bun run e2e`: run Playwright smoke tests.
- `bun run verify`: run env validation, architecture/dependency checks, typecheck, Biome, unit tests, and build.

## Architecture

Routes live in `apps/web/src/app` and stay thin. Server Components call `apps/web/src/server` for server-owned data access. Interactive Client Components use React Query and `apps/web/src/shared/api` when they need client-side server state. Shared UI primitives live in `packages/ui`; product widgets and domain UI stay in `apps/web`.

Read `docs/architecture.md` and `docs/conventions.md` before making structural changes.

## AI and Codex Setup

Project instructions live in `AGENTS.md`. Codex project config lives in `.codex/config.toml`, reusable prompts in `.codex/prompts`, project skills in `.agents/skills`, and AI-specific docs in `docs/ai`.
