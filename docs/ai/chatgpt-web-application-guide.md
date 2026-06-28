# ChatGPT Web Application Guide

This guide summarizes the AI project setup for use from the ChatGPT web application. It is informational; checked-in project files remain the source of truth.

## Project Identity

- Project name: `bulletproof-nextjs-monorepo`
- Purpose: production-ready monorepo Next.js Enterprise Application Shell
- Primary instruction file: `AGENTS.md`
- Package manager: Bun workspaces
- Formatter and linter: Biome
- Main verification commands: `bun run architecture:check`, `bun run dependencies:check`, `bun run typecheck`, `bun run check`, `bun run test`, `bun run build`

## How To Brief ChatGPT

Use this compact context:

```text
You are helping with a Bun workspace monorepo for a Next.js App Router web app.

Follow AGENTS.md first, then docs/architecture.md and docs/conventions.md.
The web app lives in apps/web. Shared UI primitives live in packages/ui.
Use Server Components and apps/web/src/server for server-first data access.
Use apps/web/src/shared/api fetch helpers for HTTP boundaries.
Do not introduce Axios, Redux, Prettier, or ESLint.
Use React Query only for interactive client-side server state.
Validate boundaries with Zod. Keep route files thin.
Keep packages from importing apps/web.
Before completion, expect bun run architecture:check, bun run dependencies:check, bun run typecheck, bun run check, bun run test, and bun run build.
```

## Repository AI Setup

- `AGENTS.md`: primary operating contract.
- `.codex/config.toml`: portable project Codex settings and reviewed MCP declarations.
- `.codex/prompts`: manual prompt library for repeated workflows.
- `.agents/skills`: focused project skills.
- `.codex/memory/project-memory.json`: small non-sensitive bootstrap memory.
- `docs/ai`: AI safety, memory, MCP, skills, setup, and token optimization docs.

## Recommended ChatGPT Workflow

1. Paste the task and `AGENTS.md`.
2. Add only the smallest relevant source files or diff.
3. Add `docs/architecture.md` and `docs/conventions.md` for architecture work.
4. Ask for a plan when work crosses apps, packages, dependencies, security, deployment, data contracts, or tests.
5. Run final verification locally in Codex or a terminal before treating work as complete.

## Safety Rules

- Do not paste secrets into ChatGPT.
- Do not paste `.env`, tokens, API keys, private credentials, production data, or private logs.
- Do not accept dependency additions without a reason.
- Do not weaken type, lint, test, security, architecture, or accessibility rules to pass checks.
- Treat AI output as a proposal until verified locally.
