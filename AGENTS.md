# AGENTS.md — westness.cc

Guidance for AI agents and contributors working on [westness.cc](https://westness.cc).

## Project Showcase Conventions

- **Alphabetical ordering:** Always keep `[[extra.projects]]` entries in `content/_index.md` sorted **alphabetically (case-insensitive)** by `name` (e.g., `Celly.Json`, `Faultline`, `Ferrous`, `folio-mcp`, `OBS HomeRun`, `Redstart`, `StrataDB`).
- Keep the project list in the `description` fields of `content/_index.md` and `config.toml` in sync and in the same alphabetical order whenever projects are added, renamed, or removed.

## Verification

Before finishing changes, verify the Zola build and internal links:

```bash
zola check --skip-external-links
zola build
```
