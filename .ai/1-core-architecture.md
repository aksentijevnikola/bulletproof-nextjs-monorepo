# Core Architecture

## Workspace ownership

- The root owns Bun workspaces, Turbo orchestration, shared TypeScript and Biome configuration, executable
  checks, runtime pins, and repository-wide scripts.
- `apps/web` is the only application. It owns App Router routes, product workflows, domain UI,
  app-specific infrastructure, server modules, and PWA behavior.
- `packages/api-contracts` owns the shared users Zod schema and DTO type.
- `packages/config` exports the shared base TypeScript configuration.
- `packages/test-utils` exports the cross-workspace `TestFactory` type.
- `packages/types` exports framework-independent `EntityId` and `Timestamp` types.
- `packages/ui` owns business-agnostic primitives, class composition, and semantic global styles.
- `packages/validation` re-exports Zod for shared validation consumers.

Add shared code to a package only when multiple workspace consumers need a stable public contract. Keep
single-app code in `apps/web`.

## Public package boundaries

Import packages through manifest exports:

- `@repo/api-contracts` exposes its root and `@repo/api-contracts/users`.
- `@repo/config` exposes `@repo/config/tsconfig/base`.
- `@repo/test-utils`, `@repo/types`, and `@repo/validation` expose their roots.
- `@repo/ui` exposes `globals.css`, `components/*`, and `lib/*`.

Do not import package-private paths that are absent from `exports`. Next.js transpiles
`@repo/api-contracts` and `@repo/ui`; adding another source package to runtime code requires review of
its build/transpile contract.

## Application layers

- `app`: routes, layouts, metadata, manifest, Route Handlers, and route-level loading, error, and
  not-found files. Keep route files declarative.
- `widgets`: composed page sections and the application shell.
- `features`: user workflows with feature-owned components, hooks, schemas, services, and types.
- `entities`: reusable domain concepts, schemas, types, and small domain UI.
- `shared`: app-wide API, auth placeholders, configuration, environment access, providers, routes,
  hooks, notifications, and generic feedback UI.
- `server`: server-only DAL, DTO, and service modules.
- `pwa`: service-worker registration and PWA types.
- `test`: app test setup, mocks, helpers, and executable-check tests.
- `types`: app-wide TypeScript types that do not fit a domain slice.

Use lowercase kebab-case file names, PascalCase components and types, camelCase functions and variables,
and `use` prefixes for hooks, matching active source. Use `@/*` for `apps/web/src/*`, `@repo/*`
for public workspace exports, and relative imports within a cohesive module.

## Dependency direction

Application code may consume public `@repo/*` exports. Shared packages may consume other packages or
external libraries through declared dependencies, but they must not import from `apps/web`. Only
`packages/ui` has executable app-import enforcement today; inspect manifests and imports for every other
package change.

`scripts/check-architecture.ts` scans TypeScript and TSX under `apps/web/src` and
`packages/ui/src`, excluding tests and E2E files. For `@/*` imports it enforces:

```text
app -> any app layer
widgets -> features, entities, shared
features -> same feature, entities, shared
entities -> same entity, shared
server -> server, entities, shared
shared -> shared, pwa
pwa -> pwa, shared
```

It also rejects `@/` or `apps/web` imports from `packages/ui`, and rejects direct `@/server`
imports from files whose first directive is `"use client"`.

The check does not validate relative cross-layer imports, non-UI packages, indirect client/server leaks,
JavaScript files, tests, or E2E files. Preserve the documented direction in those gaps and do not describe
an unenforced boundary as executable. Update the check and its tests with any intentional boundary change.

## Server and client placement

Keep secrets and protected data in server-only modules. Current DAL and server services import
`server-only`. Client Components must not import server modules. Prefer direct server-service calls for
future server-rendered data; the active users example instead demonstrates Client Component -> query ->
feature service -> internal Route Handler -> server service -> in-memory DAL.

Do not add speculative apps, layers, packages, repositories, adapters, native clients, or infrastructure.
Add a layer only when an active requirement cannot fit an existing owner and update the executable check
where enforcement is possible.

## Generated and tool-owned locations

Follow `7-tech-stack-tooling-ci.md` for generated locations, ownership, edit restrictions, and command
side effects. `apps/web/public/sw.js` is tracked source, not generated output.
