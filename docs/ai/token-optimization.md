# Token Optimization

Use the smallest context that can answer the task correctly.

## Default Read Strategy

1. Read `AGENTS.md`.
2. For architecture or placement work, read `docs/architecture.md` and `docs/conventions.md`.
3. For AI setup work, read only the relevant file in `docs/ai`.
4. For implementation, inspect the nearest app/package files and tests.
5. Search with `rg` before opening broad file sets.

## Avoid

- reading all docs when one source-of-truth file is enough
- loading `.codex/prompts` unless the task explicitly needs a reusable prompt
- loading all skills when one focused skill applies
- duplicating architecture content in project memory
- storing facts in memory that are already cheap to read from files

## When To Expand Context

Expand context when a change crosses app/package boundaries, affects security or environment handling, changes public contracts, changes test infrastructure, or modifies architecture rules.

## Memory

Project memory should stay small and non-sensitive. Treat it as a bootstrap aid, not as a replacement for current files.
