---
name: security-review
description: "Review security-sensitive changes, AI setup, environment handling, MCP configuration, dependencies, route handlers, auth boundaries, and generated code."
---

# Security Review Skill

Use this skill when reviewing security-sensitive changes, AI setup, environment handling, MCP configuration, dependencies, route handlers, auth boundaries, or generated code.

## Checklist

- No secrets, credentials, private tokens, `.env` files, production data, customer data, or private personal data are committed.
- Server-only code is not imported into Client Components.
- Environment variables are validated through the existing env modules.
- External input, form data, API responses, and route handler inputs are validated with Zod where practical.
- Authorization is enforced at the data boundary, not only in middleware/proxy.
- Dependencies are necessary, maintained, and compatible with Bun, Biome, strict TypeScript, and Next.js App Router.
- MCP servers are least-privilege, repository-scoped, and documented before use.
- Project memory stores only durable, non-sensitive project facts.
- Prompts and generated code do not weaken typecheck, lint, tests, accessibility, or security requirements.
- Logs, screenshots, and copied external content are reviewed for sensitive data before sharing with AI tools.

## Output

Return:

1. Critical risks
2. Important risks
3. Low-risk hardening
4. Tests or verification needed
5. Files to update
