---
name: frontend-quality-review
description: "Review frontend implementation quality across TypeScript, React, Next.js App Router, accessibility, state, validation, tests, and maintainability."
---

# Frontend Quality Review Skill

Use this skill when reviewing frontend implementation quality.

## Review Checklist

- TypeScript strictness
- Component boundaries
- Server/Client Component correctness
- Accessibility
- Loading/error/empty states
- State management choice
- API boundary validation
- Test coverage
- Biome compliance
- Performance risk
- Security risk
- Dependency necessity
- File organization
- Naming consistency
- Tailwind CSS v4 token usage
- React Query usage for client-side server state
- Zod validation at trust boundaries
- No secrets or private data in code, docs, tests, prompts, or memory

## Output Format

Return:

1. Summary
2. Critical issues
3. Suggested improvements
4. Tests to add
5. Verification commands

Do not recommend weakening quality gates. Use Bun commands when suggesting verification.
