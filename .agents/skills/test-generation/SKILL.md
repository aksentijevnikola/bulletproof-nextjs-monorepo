---
name: test-generation
description: "Guide test planning and test generation with Vitest, React Testing Library, MSW, and Playwright."
---

# Test Generation Skill

Use this skill when adding tests.

## Rules

- Use Vitest.
- Use React Testing Library.
- Use `test` instead of `it`.
- Test user-visible behavior.
- Avoid implementation details.
- Use MSW for network mocking.
- Avoid overmocking.
- Keep tests readable.
- Cover loading, success, error, and validation states where relevant.
- Use Playwright for smoke-level browser flows when route/navigation behavior matters.
- Include accessibility-relevant assertions for labels, roles, focus, and live regions where practical.
- Run `bun run test` for unit/integration tests and `bun run e2e` for browser smoke coverage.
