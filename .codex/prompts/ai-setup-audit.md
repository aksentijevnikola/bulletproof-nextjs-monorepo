# AI Setup Audit Prompt

Audit the repository AI coding agent setup as a senior frontend/platform engineer.

Inspect before editing:

- `AGENTS.md`
- `.codex/config.toml`
- `.codex/prompts`
- `.agents/skills`
- `.codex/memory/project-memory.json`
- `docs/ai`
- `README.md`
- core docs, package scripts, and CI workflow

Check:

- source of truth and instruction clarity
- project vs global config separation
- MCP scope and safety
- memory data policy
- prompt and skill usefulness
- dependency, secret, and generated-code policies
- verification command alignment
- ChatGPT web vs Codex local guidance

Return:

1. Executive summary
2. Current AI setup map
3. Issues by severity
4. Safe improvements to apply
5. Recommendations not implemented
6. Verification commands

Do not add secrets, credentials, external MCP servers, dependencies, or machine-specific paths.
