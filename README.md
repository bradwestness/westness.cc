# westness.cc

Source for [westness.cc](https://westness.cc) — Brad Westness's open-source projects hub, built with **[Terrane](https://terrane.westness.cc/) Slipform + Tarmac**, pure-Terrane WebP image processing (`ext/image`), a pure-Terrane browser WebAssembly UI controller (`client/` -> `wasm/site.wasm`), and [Pico CSS](https://picocss.com/), deployed to GitHub Pages via GitHub Actions.

## Local Development

### Prerequisites

- [Terrane](https://terrane.westness.cc/) `1.1.0` (e.g., `curl -fsSL https://raw.githubusercontent.com/bradwestness/terrane/main/install.sh | sh`)
- `z3` (for VerifiedMark SMT contract verification)

### Commands

```bash
# Verify all VerifiedMark specs and run native tests
terrane verify .
terrane verify client
terrane test .

# Build the browser Wasm client and native Slipform site generator
mkdir -p public/wasm .terrane
terrane build client -o public/wasm/site.wasm
terrane build . --native -o .terrane/westness-site

# Generate the static site into public/ (with Slipform 1.1 build-time internal link & #anchor auditing)
./.terrane/westness-site --out public

# Build and start the zero-Node Slipform live-reload preview server (default port 8080)
./.terrane/westness-site --out public --serve --port 8080
```

## Managing Projects

Projects are defined as `[[extra.projects]]` entries in `content/_index.md`.

> **Ordering convention:** Keep `[[extra.projects]]` entries (as well as the project list in `content/_index.md`'s `description`) sorted **alphabetically (case-insensitive)** by `name`.

```toml
[[extra.projects]]
name = "Project Name"
url = "https://project.westness.cc"
repo = "https://github.com/bradwestness/project"
post = "https://brad.westness.cc/2026/12/01/introducing-project/"
image = "content/images/project-logo.png"
image_alt = "Descriptive alt text for the project logo."
image_style = "logo" # "logo", "banner", or "cover" (default)
tags = ["Rust", "WebAssembly"]
description = "Short summary of the project."
```

## Deployment

Pushes to `main`, pull requests, and manual dispatches trigger `.github/workflows/pages.yml`, which verifies all Terrane specs with Z3, runs native tests, builds `public/wasm/site.wasm` and the native Slipform builder, and deploys `public/` to GitHub Pages on `main`.

## License

MIT License — see [LICENSE.md](LICENSE.md).
