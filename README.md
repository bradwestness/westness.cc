# westness.cc

Source for [westness.cc](https://westness.cc) — Brad Westness's projects landing page and root domain hub, built with [Zola](https://www.getzola.org/) and [Pico CSS](https://picocss.com/) and deployed to GitHub Pages via GitHub Actions.

## Local Development

### Prerequisites

- [Zola](https://www.getzola.org/documentation/getting-started/installation/) `0.23.6` or newer (e.g., `brew install zola`)

### Commands

```bash
# Start a local dev server with live reload
zola serve

# Build the production site into public/
zola build

# Validate internal links and templates
zola check --skip-external-links
```

## Managing Projects

Projects are defined as `[[extra.projects]]` entries in `content/_index.md`.

> **Ordering convention:** Keep `[[extra.projects]]` entries (as well as the project list in `content/_index.md` and `config.toml` descriptions) sorted **alphabetically (case-insensitive)** by `name`.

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

Pushes to `main` and manual dispatches trigger `.github/workflows/pages.yml`, which builds the site with Zola and deploys `public/` to GitHub Pages.

## License

MIT License — see [LICENSE.md](LICENSE.md).
