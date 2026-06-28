# Architecture

## Current Architecture

This repository is a Bun workspace monorepo with a Next.js App Router web application in `apps/web` and shared packages under `packages`.

```txt
apps/web
  src/app       Next.js routes, layouts, route handlers, metadata, manifest
  src/features  user workflows and interactive feature code
  src/entities  reusable domain nouns and business concepts
  src/widgets   composed UI blocks such as the application shell
  src/shared    app-shared API, config, env, routes, providers, hooks, utilities
  src/server    server-only DAL/services/DTOs
  src/pwa       PWA registration and helper modules
  src/test      web app test setup and mocks
packages/ui          business-agnostic UI primitives and shared styles
packages/config      shared configuration
packages/types       framework-independent shared types
packages/validation  shared validation schemas
packages/api-contracts API request/response contracts
packages/test-utils  shared test helpers
```

## Target Model

The app is `bulletproof-nextjs-monorepo`, a Next.js Enterprise Application Shell: thin App Router routes, server-first data access, FSD-inspired boundaries, fetch-based API helpers, PWA installability, shadcn/Radix/Tailwind UI primitives, strict validation, modern testing, and structured AI-agent knowledge.

## Data Access

Server-rendered flow:

```txt
Server Component -> server/dal -> server/service -> shared/api or backend SDK -> safe DTO -> UI
```

Interactive client flow:

```txt
Client Component -> React Query -> shared/api fetch client -> Route Handler or external API -> validated result
```

Server Components should call `apps/web/src/server` directly instead of calling internal Route Handlers. Route Handlers are thin BFF adapters and external HTTP boundaries.

## API Layer

`apps/web/src/shared/api` owns reusable fetch utilities:

- `fetch-client.ts` wraps platform `fetch`.
- `parse-api-response.ts` parses JSON and validates optional Zod schemas.
- `api-error.ts` normalizes API errors.
- `api-result.ts` provides typed result helpers.
- `http-status.ts` centralizes common HTTP status codes.

Axios is not part of the target architecture.

## UI Layer

`packages/ui` owns business-agnostic primitives, Radix wrappers, Tailwind-styled components, and shared styles. Feature forms, app shell layout, and domain-specific components remain in `apps/web`.

## PWA

The web app is PWA-ready from `apps/web`. PWA baseline is Level 1 and Level 2: manifest, icons, a minimal service worker, and production-only registration. There is no separate `apps/pwa` or `apps/mobile` without a native app requirement.
