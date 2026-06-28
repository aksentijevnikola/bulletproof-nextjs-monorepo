# Project Memory Policy

Project memory is for durable, non-sensitive facts that help agents work consistently.

Memory may include a small bootstrap snapshot of project identity, package manager, architecture direction, and recurring rules. Beyond that seed, do not store facts already easy to read from committed files.

Store:

- durable decisions not already captured in docs
- repeated mistakes and fixes
- stable local workflow quirks
- small non-sensitive bootstrap facts

Do not store:

- secrets, credentials, tokens, or auth profiles
- personal data, customer data, production data, or private logs
- temporary debugging notes
- large architecture copies already present in docs
- stale package choices, such as removed API clients

Review `.codex/memory/project-memory.json` periodically. Remove stale facts and move long-lived decisions into docs or ADRs when they become part of the product architecture.
