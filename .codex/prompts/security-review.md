# Security Review Prompt

Review the current changes and relevant repository setup for security risk.

Check:

- secrets, credentials, tokens, `.env` handling, and private data
- Server/Client Component boundaries and `server-only` imports
- route handlers, forms, and API input validation
- Zod validation at trust boundaries
- dependency additions and supply-chain risk
- MCP, AI memory, generated-code, and prompt-injection risks
- authorization assumptions
- security headers and deployment configuration

Return:

1. Critical findings
2. Important findings
3. Low-risk improvements
4. Missing tests or checks
5. Verification commands

Do not recommend bypassing security, type, lint, test, or accessibility checks.
