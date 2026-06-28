# Environment

## Files

- Example file: `apps/web/.env.example`
- Local file: `apps/web/.env.local`
- Runtime schemas: `apps/web/src/shared/env`

Do not commit local environment files or secrets.

## Validation

```bash
bun run env:example:check
bun run env:check
```

`env:example:check` verifies the committed example file. `env:check` validates runtime values for the current environment.

## Public Vs Server Variables

Only variables prefixed with `NEXT_PUBLIC_` may be read by Client Components. Server-only values must stay in server modules, route handlers, or server configuration.

## Required Baseline

See `apps/web/.env.example` for the current required baseline. Keep this file updated when adding, renaming, or removing environment variables.
