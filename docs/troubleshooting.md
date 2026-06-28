# Troubleshooting

## Workspace Install

If dependency resolution fails, run:

```bash
bun install
```

Use `bun install --frozen-lockfile` in CI and verification after the lockfile is current.

## Path Aliases

The web app alias `@/*` points to `apps/web/src/*`. Package imports use workspace names such as `@repo/ui` and `@repo/api-contracts`.

## TypeScript Or Build Failures

Check package boundaries first:

- packages must not import from `apps/web`
- Client Components must not import `apps/web/src/server`
- Server Components should not fetch internal Route Handlers by default
- shared code must not import features or entities

## Tailwind And UI Package

App CSS lives in `apps/web/src/app/globals.css` and imports `@repo/ui/globals.css`. The app CSS includes `@source "../../../../packages/ui/src"` so Tailwind scans UI package classes.

## Playwright

Playwright specs live in `apps/web/e2e`. The config starts the web app from `apps/web`.

## PWA

If browser behavior looks stale after service worker changes, unregister the service worker from browser devtools and reload. The current service worker intentionally avoids aggressive offline caching.
