# Conventions

## File Placement

- `apps/web/src/app`: routes, layouts, metadata, loading/error/not-found files, route handlers, manifest.
- `apps/web/src/features`: user workflows and feature-owned hooks/services/components.
- `apps/web/src/entities`: reusable domain nouns, schemas, types, and small business UI.
- `apps/web/src/widgets`: composed app sections such as app shell, sidebar, header, and dashboard blocks.
- `apps/web/src/shared`: app-shared API, config, env, routes, providers, hooks, utilities, and feedback UI.
- `apps/web/src/server`: server-only DAL/services/actions/repositories/DTOs.
- `apps/web/src/pwa`: PWA registration, install helpers, notification helpers.
- `packages/ui`: business-agnostic primitives only.

## Import Boundaries

```txt
app -> widgets, features, entities, shared, server
widgets -> features, entities, shared
features -> entities, shared
entities -> shared
server -> entities, shared, packages
shared -> external libraries or same shared layer only
packages -> no apps/web imports
```

Forbidden by default:

- `shared -> features`
- `shared -> entities`
- `entities -> features`
- feature-to-feature imports
- Client Component imports from `server`
- `packages/ui` imports from `apps/web`
- business/domain UI in `packages/ui`
- large business logic in route files

## Data And Validation

Use Zod at trust boundaries: route handlers, server actions, fetch responses, forms, and environment variables. Share contracts from `packages/api-contracts` only when more than one surface needs them.

## API Usage

Use `apps/web/src/shared/api` for fetch-based request helpers. Use React Query only for interactive client-side server state. Server Components and server files should use direct server services/DAL functions.

## UI

Use `packages/ui` for reusable primitives. Keep app shell and product composition in `apps/web/src/widgets`; keep feature-specific forms and components in `apps/web/src/features`.
