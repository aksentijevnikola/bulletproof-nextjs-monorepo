# Code Review Prompt

Review the current changes as a senior frontend/platform engineer.

Inspect the relevant diff and nearby code before commenting. Lead with findings. Prefer no issue over speculative feedback.

Check:

- correctness
- TypeScript
- Next.js App Router usage
- Server/Client boundaries
- accessibility
- state management
- testing
- Biome compliance
- security
- dependency necessity
- environment and secret handling
- maintainability

Return:

1. Blocking issues
2. Non-blocking improvements
3. Missing tests
4. Suggested patch plan
5. Verification commands to run

Do not suggest weakening typecheck, lint, tests, security, accessibility, or architecture rules to make the change pass.
