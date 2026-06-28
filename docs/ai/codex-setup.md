# Codex Setup

This repository is optimized for Codex through `AGENTS.md`, project-scoped `.codex/config.toml`, repo-scoped skills, reusable prompts, and small project memory.

## Read Order

1. `AGENTS.md`
2. `docs/architecture.md`
3. `docs/conventions.md`
4. relevant `docs/ai/*`
5. relevant `.agents/skills/*`
6. relevant `.codex/prompts/*`
7. nearest package or app source files

Do not read broad source trees when a task is local to one feature, package, or document.

## Repository Context

- `apps/web` is the Next.js App Router application.
- `packages/ui` owns business-agnostic UI primitives.
- `packages/api-contracts` owns shared API DTO contracts.
- `packages/test-utils`, `packages/types`, `packages/validation`, and `packages/config` are shared workspace packages.
- `docs/architecture.md` and `docs/conventions.md` are the architecture source of truth.

## Project Config

`.codex/config.toml` contains portable project settings only. It configures reviewed, repository-scoped MCP declarations. Provider credentials, auth profiles, API keys, personal model preferences, and machine-specific settings belong in global user config, not in this repository.

Trust the project in Codex before relying on project MCP servers. Run Codex from the repository root so relative paths resolve correctly.

## Prompts And Skills

Prompts live in `.codex/prompts`. They are a manual prompt library; do not assume they are auto-loaded by Codex.

Repo-scoped skills live in `.agents/skills`. Use them when the task matches a focused workflow such as App Router architecture, frontend review, testing, dependency review, or security review.

For token usage rules, see `docs/ai/token-optimization.md`.

Verify work with:

```bash
bun run verify
```
