# Security

## Core Rules

- Never commit secrets or `.env.local`.
- Validate environment variables through `apps/web/src/shared/env`.
- Keep server-only logic in `apps/web/src/server` and import `server-only` in server modules.
- Do not import server files into Client Components.
- Validate API and form boundaries with Zod.
- Normalize external errors before they reach UI.
- Keep MCP configuration repository-scoped and pinned.

## API Security

Use `apps/web/src/shared/api` for fetch helpers and error normalization. Do not expose raw backend error shapes to UI. Do not expose secrets to Client Components or public environment variables.

## Route Handlers

Route Handlers should be thin adapters. They may validate requests, call server services, and return safe DTOs. They should not contain large business workflows.

## PWA

The service worker is registered only in production. Keep caching conservative until a product-specific offline strategy exists.

## Dependencies

Add production dependencies only when the repository cannot solve the problem with existing dependencies or platform APIs. Do not add Axios for new API work.
