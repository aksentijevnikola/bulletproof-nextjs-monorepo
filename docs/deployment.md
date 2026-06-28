# Deployment

## Application

The deployable Next.js application lives in `apps/web`. Root scripts delegate through Turborepo/Bun workspace tasks.

## Build

```bash
bun install --frozen-lockfile
bun run env:check
bun run typecheck
bun run check
bun run test
bun run build
```

Run `bun run e2e` in CI or release workflows that validate browser smoke behavior.

## Vercel

Set the project root to `apps/web` if deploying the web app directly, or keep the repository root if the platform is configured to run root workspace scripts. Required environment variables are documented in `docs/environment.md`.

## PWA Assets

PWA manifest and icons live in `apps/web/src/app/manifest.ts` and `apps/web/public`. Service worker registration is production-only.
