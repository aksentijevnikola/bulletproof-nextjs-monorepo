---
name: nextjs-app-router-architecture
description: "Review or guide Next.js App Router architecture, route files, Server and Client Component boundaries, route handlers, metadata, loading, error, and not-found states."
---

# Next.js App Router Architecture Skill

Use this skill when creating, reviewing, or refactoring routing, layouts, pages, Server Components, Client Components, route handlers, metadata, loading states, error states, and not-found states.

## Rules

- Prefer Server Components by default.
- Use `"use client"` only when required.
- Keep route files thin.
- Move business workflows into `apps/web/src/features`.
- Move reusable app infrastructure into `apps/web/src/shared`.
- Move server-only data access into `apps/web/src/server`.
- Use route groups for different layouts.
- Use `loading.tsx` for route-level loading UI.
- Use `error.tsx` for recoverable route errors.
- Use `global-error.tsx` for root-level errors.
- Use `not-found.tsx` and `global-not-found.tsx` where appropriate.
- Do not import server-only code into Client Components.
- Use native Next.js capabilities before adding libraries.
- Validate route handler input and external data with Zod where practical.
- Keep environment access behind server/client env modules.
- Use React Query only in Client Components for client-side server state.
- Re-check authorization in Server Components, Server Actions, or route handlers when protected data is involved.
- Run `bun run typecheck`, `bun run check`, and relevant tests after architecture changes.
