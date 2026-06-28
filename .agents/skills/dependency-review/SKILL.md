---
name: dependency-review
description: "Review dependency additions, removals, and replacements for necessity, compatibility, security, and bundle impact."
---

# Dependency Review Skill

Use this skill before adding or replacing dependencies.

## Checklist

- Is the dependency necessary?
- Can the platform/framework already solve this?
- Is it actively maintained?
- Is it compatible with Next.js App Router?
- Is it compatible with Bun?
- Does it increase client bundle size?
- Is it only needed in development?
- Does it introduce security risk?
- Is there a simpler internal abstraction?
- Does it duplicate an existing dependency or native browser/Next.js capability?
- Does it require provider credentials, scripts, or postinstall behavior?
- Is it compatible with Biome and strict TypeScript?

## Rule

Do not add a production dependency without a short justification.
Use Bun for dependency changes. Do not introduce ESLint, Prettier, Redux, or Zustand unless explicitly requested and justified by a real use case.
