# Technology, Tooling, and CI

This file is the only canonical owner of exact versions and command write classifications. Manifests,
runtime pins, `bun.lock`, configuration, and workflows remain authoritative. Update this file when any
of them changes.

## Runtime and workspace

- Node.js: `24` in `.node-version` and `.nvmrc`; the engine range is `>=24.0.0 <25`.
- Bun: `1.3.14` in `.bun-version` and `packageManager`; the engine floor is `>=1.3.0`.
- Turborepo: `2.8.0`.
- TypeScript: `6.0.3`, with strict, no-emit, unchecked-index, override, and switch-fallthrough checks.
- Workspaces: `apps/*` and `packages/*`.

`turbo.json` makes development and start tasks persistent and uncached. Environment checks are
uncached. Typecheck depends on dependency typechecks. Test depends on dependency builds. Build outputs are
`.next/**` and `dist/**`; E2E depends on build and is uncached.

## Direct resolved dependencies

`bun.lock` resolves the direct manifest versions below:

- Framework: Next.js `16.2.9`; React and React DOM `19.2.7`; `server-only` `0.0.1`.
- Data and forms: Zod `4.4.3`; TanStack React Query and devtools `5.101.1`; React Hook Form
  `7.76.1`; Hook Form resolvers `5.4.0`.
- UI: Tailwind CSS and its PostCSS plugin `4.3.1`; `tw-animate-css` `1.4.0`; `radix-ui`
  `1.6.0`; Radix Label `2.1.7`; CVA `0.7.1`; `clsx` `2.1.1`; `tailwind-merge`
  `3.6.0`; Lucide React `1.21.0`; `next-themes` `0.4.6`; Sonner `2.0.7`.
- Tooling and tests: Biome `2.5.1`; `tsx` `4.22.3`; Vitest `4.1.9`; Vite React plugin
  `6.0.2`; Testing Library React `16.3.2`, user-event `14.6.1`, and jest-dom `6.9.1`;
  jsdom `29.1.1`; MSW `2.14.6`; Playwright `1.61.1`; axe Playwright `4.12.1`.
- Type packages: Node `24.13.2`; React `19.2.17`; React DOM `19.2.3`.

Workspace packages use `workspace:*`. External manifest entries must use exact stable versions.
`scripts/check-dependencies.ts` requires `bun.lock`, rejects version ranges and prereleases, aligns
React with React DOM, aligns Query with its devtools, and prohibits Axios, ESLint, Prettier, Redux,
Zustand, Jotai, Recoil, `next-pwa`, `@reduxjs/*`, and `@nx/*`.

`bunfig.toml` sets `install.exact = false`, while the executable dependency check requires exact
manifest versions. After approval for a dependency change, use an exact-version Bun operation, inspect
the manifest and lockfile diff, and run the dependency check.

Known generated-state mismatch: root `package.json` is named `bulletproof-nextjs-monorepo`, while the
root workspace entry in `bun.lock` still says `bulletproof-nextjs`. Direct resolutions otherwise match.
Do not hand-edit the lockfile; repairing this requires an authorized Bun lockfile update.

## Root command classification

### Development command

- `bun run dev`: Turbo starts the web app; writes Next and Turbo development output.
- `bun run test:watch`: Turbo starts interactive web Vitest; may write Vite and Turbo cache state.
- `bun run e2e:ui`: Turbo starts Playwright UI; may write browser-test artifacts.

### Non-writing verification command

- `bun run env:check`: Turbo runs the read-only runtime environment parser with caching disabled.
- `bun run env:example:check`: Turbo reads and validates the committed example with caching disabled.
- `bun run architecture:check`: runs the TypeScript architecture analyzer.
- `bun run dependencies:check`: reads manifests and verifies dependency policy.
- `bun run format:check`: checks Biome formatting without `--write`.
- `bun run lint`: checks Biome lint rules without `--write`.
- `bun run check`: checks Biome formatting, lint, and imports without `--write`.

### Writing or auto-fix command

- `bun run format`, `bun run lint:fix`, and `bun run check:fix`: modify files.

### Generated-output verification command

- `bun run test`: Turbo and Vitest may write Turbo and Vite cache state.
- `bun run test:coverage`: additionally writes `apps/web/coverage`.

### Production or build command

- `bun run build`: writes production Next and Turbo outputs.
- `bun run start`: starts the previously built production app.
- `bun run e2e`: depends on build and may write reports, results, and traces.
- `bun run verify`: includes generated type output, caches, tests, and a production build.

### Generated-code command

- `bun run typecheck`: runs `next typegen` and incremental TypeScript through Turbo. It can update
  `.next/types`, `next-env.d.ts`, `tsconfig.tsbuildinfo`, and Turbo state. No non-writing
  repository-wide typecheck exists.

Task-scoped arguments retain the base command's classification unless direct inspection proves otherwise.

## Workspace command classification

- `@repo/web#dev` and `#test:watch`: Development command.
- `@repo/web#e2e:ui`: Development command that may write Playwright artifacts.
- `@repo/web#env:check` and `#env:example:check`: Non-writing verification command when run directly.
- `@repo/web#test`: Generated-output verification command because Vitest may write Vite cache state.
- `@repo/web#test:coverage`: Generated-output verification command that writes coverage.
- `@repo/web#build` and `#start`: Production or build command.
- `@repo/web#e2e`: Generated-output verification command that requires an existing build and writes
  browser-test artifacts.
- `@repo/web#typecheck`: Generated-code command for Next route types and incremental TypeScript state.
- `@repo/ui#test`: Generated-output verification command because Vitest may write Vite cache state.
- `@repo/ui#typecheck`, `@repo/api-contracts#typecheck`, `@repo/test-utils#typecheck`,
  `@repo/types#typecheck`, and `@repo/validation#typecheck`: Non-writing verification commands when
  run directly; their TypeScript configs do not enable incremental output.
- `@repo/config`: no scripts.

Coverage uses the V8 provider in configuration, but `@vitest/coverage-v8` is absent from manifests and
the lockfile. Do not claim `test:coverage` is runnable until an approved dependency change supplies it.

## Environment and secrets

The example, Zod schemas, and Turbo global environment agree:

- Public: `NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_URL`, and optional
  `NEXT_PUBLIC_API_BASE_URL`.
- Server-only: `API_BASE_URL` and `AUTH_SECRET`.
- Runtime-provided: `NODE_ENV`.
- Playwright controls: `PLAYWRIGHT_BASE_URL`, `PLAYWRIGHT_SKIP_WEBSERVER`, and `CI`.

Keep local values in `apps/web/.env.local`. Never commit or expose secrets. Only `NEXT_PUBLIC_*`
values may enter client code.

## Generated and tool-owned state

- Bun: `bun.lock` and `node_modules/`.
- Turbo: root and workspace `.turbo/` caches and logs.
- Next.js: `apps/web/.next/` and tracked `apps/web/next-env.d.ts`.
- TypeScript: `apps/web/tsconfig.tsbuildinfo`.
- Vitest and Vite: `node_modules/.vite/` and app-local Vite cache.
- Coverage: `apps/web/coverage/`.
- Playwright: `apps/web/playwright-report/` and `apps/web/test-results/`.
- Builds: `dist/` and `out/` when produced.
- shadcn: app and UI `components.json` files configure tool placement; generated components still require
  review before acceptance.

Do not hand-edit generated state. Confirm the owner and request approval before running its writer.

## Tests and CI

Vitest covers unit, component, Route Handler, architecture-check, and dependency-check behavior. React
Testing Library and user-event cover UI behavior. MSW mocks HTTP in tests. There is no separate integration
test command or coverage threshold.

Playwright has one Chromium project. The app-shell spec covers primary routes, mobile navigation, and one
axe scan on the home page.

`.github/workflows/verify.yml` runs separate Ubuntu verification and E2E jobs. It installs with a frozen
lockfile; runs environment, architecture, dependency, type, Biome, unit-test, and production-build steps;
installs Chromium; runs E2E; and uploads failed browser artifacts for seven days. It does not call the root
`verify` script as one step.

`.github/dependabot.yml` checks Bun dependencies weekly on Monday and GitHub Actions weekly on Tuesday.

## Missing infrastructure

- NOT PRESENT: Docker or Compose.
- NOT PRESENT: a deployment workflow or provider configuration.
- NOT PRESENT: structured logging, tracing, monitoring, or observability integration.
- NOT PRESENT: analytics.
- NOT PRESENT: feature flags.
- NOT PRESENT: localization tooling.
- NOT PRESENT: API or schema code generation.
- NOT PRESENT: a third-party PWA package, Workbox, or offline cache.
