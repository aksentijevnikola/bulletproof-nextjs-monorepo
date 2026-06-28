# MCP Setup

The project config declares three MCP servers:

- `filesystem`, scoped to the project directory.
- `memory`, backed by `.codex/memory/project-memory.json`.
- `sequential-thinking`, for complex planning.

Bun is the project package manager. MCP server runners use `npx` for compatibility because many MCP packages are Node-first.

The committed MCP package versions are pinned:

- `@modelcontextprotocol/server-filesystem@2026.1.14`
- `@modelcontextprotocol/server-memory@2026.1.26`
- `@modelcontextprotocol/server-sequential-thinking@2025.12.18`

## Approved project MCP servers

| Server | Purpose | Scope | Risk | Recommendation |
|---|---|---|---|---|
| `filesystem` | Project file context and file operations | Repository root only (`.`) | Medium: filesystem tools can expose or modify files inside the repository | Keep scoped to the repo. Do not broaden to home, drive root, or parent directories without explicit review. |
| `memory` | Durable project memory | `.codex/memory/project-memory.json` | Low to medium: memory can retain sensitive data if misused | Store only durable, non-sensitive project facts. Never store secrets, personal data, customer data, or temporary debugging notes. |
| `sequential-thinking` | Complex planning support | No repository filesystem scope declared here | Low: reasoning helper, but still tool-provided context | Use for planning only. Do not treat it as verification evidence. |

## Governance

- Do not add MCP servers without reviewing their package source, command, tool surface, permissions, filesystem scope, network access, and data handling.
- Do not commit provider credentials, auth profiles, API keys, tokens, private MCP credentials, or machine-specific paths.
- Keep project config portable. Personal model preferences, auth profiles, and private integrations belong in user-level Codex config.
- Local MCP server commands execute code on the developer machine. Review startup commands before approving them.
- The current config uses `npx -y` for compatibility and pins package versions to avoid silent MCP behavior drift. Revalidate versions before changing them.

## Troubleshooting

If MCP fails:

1. Confirm the project is trusted in Codex.
2. Run Codex from the repository root so relative paths resolve correctly.
3. Check Node and npm availability.
4. Check that `.codex/memory/project-memory.json` is valid JSON.
5. Review the MCP command and arguments before approving retries.
