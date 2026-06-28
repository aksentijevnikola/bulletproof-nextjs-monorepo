# Refactor Plan Prompt

Inspect the target area and propose a safe refactor.

Rules:

- Do not change behavior unless requested.
- Preserve public APIs unless justified.
- Keep diffs small.
- Add or update tests.
- Run verification.
- Do not introduce new dependencies unless the refactor cannot be done safely without them.
- Do not weaken quality gates, security checks, or accessibility requirements.

Return:

1. Current problems
2. Refactor steps
3. Files affected
4. Risk level
5. Test plan
6. Verification commands
