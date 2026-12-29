# AGENTS.md — westness.cc

Guidance for AI agents and contributors working on [westness.cc](https://westness.cc).

## Project Showcase Conventions

- **Alphabetical ordering:** Always keep `[[extra.projects]]` entries in `content/_index.md` sorted **alphabetically (case-insensitive)** by `name` (e.g., `Antivenin`, `Celly.Json`, `Faultline`, `Ferrous`, `Floorplan`, `folio-mcp`, `OBS HomeRun`, `Plimsoll`, `Portafilter`, `Redstart`, `Storeypole`, `StrataDB`, `Terrane`, `VerifiedMark`).
- Keep the project list in the `description` field of `content/_index.md` in sync and in the same alphabetical order whenever projects are added, renamed, or removed.

## Architecture

- Root Plate (`westness_site`): Pure-Terrane Slipform + Tarmac (`views/*.trn.html`) + `ext/image` WebP static site generator (`.trn/{main,media,projects,render}.trn`).
- Browser Client Plate (`client/`, `Only: alloc, dom`): Pure-Terrane WebAssembly UI controller (`client/.trn/{main,math,render}.trn`) compiled to `public/wasm/site.wasm` and booted via `terrane.boot.mjs`.

## Verification

Before finishing changes, verify all specs, run native tests, and perform a full Slipform build:

```bash
terrane verify .
terrane verify client
terrane test .
mkdir -p public/wasm .terrane
terrane build client -o public/wasm/site.wasm
terrane build . --native -o .terrane/westness-site
./.terrane/westness-site --out public
```
