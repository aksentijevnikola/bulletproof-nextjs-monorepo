# bulletproof-nextjs-monorepo

`bulletproof-nextjs-monorepo` is a Bun workspace and Turborepo application shell with one Next.js App
Router app. It provides strict TypeScript, server and HTTP boundaries, shared UI primitives, form and
response validation, client query state, automated checks, browser smoke tests, and a conservative PWA
baseline.

It is not a finished product. Authentication, authorization enforcement, persistence, localization,
offline caching, deployment-provider configuration, observability, analytics, and feature flags are not
implemented.

## Requirements

Use the Node version in `.node-version` or `.nvmrc` and the Bun version in `.bun-version` and
`package.json#packageManager`. Use Bun for dependency and workspace operations. Exact stack versions
and dependency policy are maintained in [`.ai/7-tech-stack-tooling-ci.md`](.ai/7-tech-stack-tooling-ci.md).

## Install and develop

```powershell
bun install
Copy-Item apps/web/.env.example apps/web/.env.local
bun run env:check
bun run dev
```

On macOS or Linux, copy the environment file with:

```bash
cp apps/web/.env.example apps/web/.env.local
```

Open `http://localhost:3000`. The root development command starts `apps/web` through Turborepo.

## Workspace

```text
apps/web               Next.js application and product-specific code
packages/api-contracts shared Zod API contracts
packages/config        shared TypeScript configuration export
packages/test-utils    cross-workspace test type
packages/types         framework-independent shared types
packages/ui            business-agnostic UI primitives and global tokens
packages/validation    shared Zod export
scripts                executable architecture and dependency checks
```

`apps/web/src/app` owns routes and route states. `widgets` composes page sections, `features` owns
workflows, `entities` owns reusable domain concepts, `shared` owns app-wide infrastructure, `server`
owns server-only DAL and services, and `pwa` owns PWA registration and types.

Application dependencies flow from routes toward widgets, features, entities, shared infrastructure, and
server boundaries. Feature and entity slices may import only their own slice at the same layer. Workspace
packages expose only manifest-declared entry points and must not depend on app internals. The exact enforced
subset and its limitations are in [`.ai/1-core-architecture.md`](.ai/1-core-architecture.md).

## Routes and data flow

The starter includes:

- `/`: public landing page.
- `/login`: demonstration form; it does not create a real session.
- `/dashboard` and `/settings`: application-shell examples without access enforcement.
- `/api/health`: health response.
- `/api/users`: validated users response backed by an in-memory DAL.

The users example flows from a Client Component through TanStack Query and the native-fetch wrapper to a
Route Handler, server service, and in-memory DAL. Future server-rendered data should call server services
directly when HTTP is not the real boundary. Zod validates shared contracts and untrusted responses;
`ApiError` normalizes HTTP and parsing failures.

## Environment

`apps/web/.env.example` is the committed template. Keep local values in `apps/web/.env.local`.

- `NEXT_PUBLIC_APP_NAME`: public non-empty application name.
- `NEXT_PUBLIC_APP_URL`: public absolute application URL.
- `NEXT_PUBLIC_API_BASE_URL`: optional public API path or URL.
- `API_BASE_URL`: server-only absolute API URL.
- `AUTH_SECRET`: server-only secret with at least 32 characters.

Only `NEXT_PUBLIC_*` values may enter client code. Never commit environment files, credentials, or
production data. Keep the example, schemas, and Turbo environment list aligned.

## UI, accessibility, and PWA

`packages/ui` provides Tailwind and Radix-based primitives, semantic light/dark tokens, class helpers,
and variants. App-specific composition stays in `apps/web`. `next-themes` applies class-based system,
light, and dark themes.

Use semantic HTML, visible focus, connected labels and errors, keyboard-operable primitives, live regions,
reduced-motion behavior, sufficient contrast, and layouts that reflow under narrow widths and zoom.
Playwright includes a home-page axe scan; changed interactions still require focused keyboard, focus, zoom,
and screen-reader verification.

The PWA baseline is a manifest, icons, production-only service-worker registration, and a static service
worker that activates and claims clients. It does not cache content or provide offline UI.

## Commands

- `bun run dev`: start local development.
- `bun run env:check`: validate current environment values.
- `bun run env:example:check`: validate the committed environment template.
- `bun run architecture:check`: validate executable source boundaries.
- `bun run dependencies:check`: validate lockfile and dependency policy.
- `bun run format:check`: check formatting.
- `bun run lint`: check lint rules.
- `bun run check`: run the combined Biome check.
- `bun run typecheck`: generate Next route types and check TypeScript.
- `bun run test`: run workspace tests.
- `bun run test:coverage`: request web coverage; the configured coverage provider dependency is currently
  missing.
- `bun run build`: create production output.
- `bun run e2e`: build and run Chromium smoke tests.
- `bun run verify`: run the full environment, architecture, dependency, type, Biome, test, and build chain.

Several checks write generated or cache output. Review command classifications in
[`.ai/7-tech-stack-tooling-ci.md`](.ai/7-tech-stack-tooling-ci.md) before using them in restricted tasks.

Vitest covers unit, component, Route Handler, architecture, and dependency-check behavior. React Testing
Library and MSW support UI and HTTP tests. Playwright covers primary routes and mobile navigation. There is
no separate integration-test command or coverage threshold.

## CI and deployment

GitHub Actions installs from the frozen lockfile, runs each verification stage, builds the app, installs
Chromium, runs E2E, and retains failed Playwright artifacts. Dependabot checks Bun and GitHub Actions
dependencies weekly.

No deployment provider or deployment workflow is configured. The deployable application is
`apps/web`; choose the deployment target and environment ownership before adding provider-specific
configuration. Preserve the response security headers in `apps/web/next.config.ts`.

## Troubleshooting

- Install failure: verify the pinned Node and Bun versions, then run `bun install`. Do not hand-edit
  `bun.lock`.
- Environment failure: compare `.env.local` with `.env.example`, then run both environment checks.
- Boundary failure: run `bun run architecture:check` and inspect
  [`.ai/1-core-architecture.md`](.ai/1-core-architecture.md).
- Missing UI styles: keep the UI stylesheet import and package `@source` directive in
  `apps/web/src/app/globals.css`.
- Stale PWA behavior: unregister the service worker in browser developer tools and reload.
- Browser-test startup failure: create a production build when authorized, confirm Chromium is installed,
  and check whether another process owns the configured base URL.

## AI agents

Agents read [`AGENTS.md`](AGENTS.md), then [`.ai/README.md`](.ai/README.md), then only the topic files
routed for the task. Claude Code inherits the same contract through [`CLAUDE.md`](CLAUDE.md).
