# Testing

## Tools

- Vitest for unit and component tests.
- React Testing Library for user-facing component behavior.
- MSW for API boundary mocks.
- Playwright for browser smoke tests.
- Biome and TypeScript as required quality gates.

## Commands

```bash
bun run env:check
bun run env:example:check
bun run architecture:check
bun run dependencies:check
bun run typecheck
bun run check
bun run test
bun run build
bun run e2e
bun run verify
```

`bun run verify` runs the standard non-browser verification set, including architecture and dependency gates. Run `bun run e2e` for route, app shell, browser, PWA, or layout changes.

## Placement

- App-local setup and mocks live in `apps/web/src/test`.
- App e2e specs live in `apps/web/e2e`.
- Shared package tests live next to package source.
- Cross-package helpers belong in `packages/test-utils` only when more than one package or app uses them.

## Expectations

Prefer behavior tests over implementation tests. Use `test` instead of `it`. Mock external boundaries, not internal components. Keep tests deterministic, readable, and aligned with user-visible behavior.
