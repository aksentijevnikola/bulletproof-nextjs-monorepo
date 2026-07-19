# React, Next.js, and TypeScript

## Rendering boundaries

Use Server Components by default. Add `"use client"` only for stateful interaction, event handlers,
React hooks, browser APIs, client context, forms, TanStack Query, theme/toast providers, error-boundary
recovery, or service-worker registration. Place the boundary at the smallest interactive subtree and pass
serializable props across it.

React Compiler is not enabled in `apps/web/next.config.ts`. Do not claim compiler optimizations or add
compiler-specific rules without a configuration change. Follow active code: use manual memoization only
when stable identity is required or measurement justifies it.

## Hooks and effects

Keep render pure. Follow this guide:

```text
Derived value -> calculate during render
User interaction -> event handler
External synchronization -> Effect with cleanup
External store -> established library hook or useSyncExternalStore
Remote data -> established server or query layer
Component reset -> stable key
```

Use effects for subscriptions, timers, imperative browser APIs, error reporting, mounted-state detection,
or service-worker registration. Include every reactive dependency and clean up timers, listeners,
subscriptions, and abortable work. Do not copy props or remote data into state through an effect. Follow
`4-state-forms-url.md` for state ownership.

## App Router states

Use route files for routing concerns only. The app has `loading.tsx`, route and global error boundaries,
and route and global not-found states. Add route-level loading when navigation can suspend. Put recoverable
retry UI in an error boundary and preserve safe error reporting. Add explicit `Suspense` only when a
subtree needs an independent streaming boundary; do not wrap synchronous UI without a reason.

No Server Actions, middleware, or proxy are present. Do not invent their contracts. Route Handler and
server-data rules live in `3-api-server-actions-contracts.md`.

## TypeScript

Keep strict mode, `noUncheckedIndexedAccess`, `noImplicitOverride`, and
`noFallthroughCasesInSwitch` passing. Prefer inferred types from canonical schemas and public package
exports. Do not use `any`, unchecked assertions, or non-null assertions to bypass uncertainty.

Treat parsed JSON, caught errors, external data, and nullable values as untrusted. Narrow `unknown` with
Zod, `typeof`, `instanceof`, or property checks. Handle `null` and `undefined` explicitly. Use
discriminated unions for multi-state workflows and exhaustive `never` checks when every case must be
handled.

Follow `7-tech-stack-tooling-ci.md` for generated Next route types, TypeScript metadata, edit
restrictions, and typecheck side effects.
