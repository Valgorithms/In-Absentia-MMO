# Contributing & Local Setup

In Absentia is open source under the **MIT License** (`LICENSE.md`) and welcomes contributions to backend systems, design refinement, tests, and this wiki.

## Repository & Coding Standards

From `CONTRIBUTING.md` and `composer.json`:

- **PHP Version**: PHP `^8.3` with **PSR-4 autoloading** (`IA\` &rarr; `src/IA/`, `BackendPhp\` &rarr; `src/IA/backend/`).
- **Formatting**: Run PHP-CS-Fixer before opening a pull request:
  ```bash
  composer run-script cs
  ```
- **Unit Tests**: Run the Pest test suite:
  ```bash
  composer run-script unit
  ```
- **Issues**: Please use the [GitHub issue tracker](https://github.com/Valgorithms/In-Absentia-MMO/issues) for reporting bugs or code issues.

## Building & Previewing the Wiki Locally

This wiki is built with [mdBook](https://rust-lang.github.io/mdBook/) and requires **no external preprocessors** — only the standard `mdbook` binary (`v0.5.x`).

### 1. Install mdBook
Download the prebuilt binary for your platform from the [mdBook Releases](https://github.com/rust-lang/mdBook/releases) page, or install via Cargo:

```bash
cargo install mdbook
```

### 2. Build or Serve Live
From the repository root:

```bash
# Build static HTML into wiki/book/
mdbook build wiki

# Start a local dev server with live reload at http://localhost:3000
mdbook serve wiki --open
```

### 3. Wiki Structure

```text
wiki/
├── book.toml                 # mdBook configuration & search settings
├── theme/
│   ├── head.hbs              # Fonts, OpenGraph & theme-color meta tags
│   ├── in-absentia.css       # Custom dark obsidian/brass/teal UI theme
│   └── in-absentia.js        # Breadcrumbs, sidebar search, on-page TOC & section footer
└── src/
    ├── SUMMARY.md            # Navigation hierarchy
    ├── README.md             # Landing page (hero & topic cards)
    ├── world/                # Persistent world, core loop, lore & species
    ├── mechanics/            # Contracts, stats, legacy, research, economy, governance/magic
    └── architecture/         # API/system architecture, roadmap & contributing
```

### Guidelines for Wiki Edits
- **Keep design vs. implementation honest.** Use status badges (`Design Specification`, `WIP`, `Implemented`) whenever documenting features so players and contributors never mistake planned design specs for live playable functionality.
- **Verify links locally** with `mdbook build wiki` before pushing. Remember that links inside Markdown use `.md` paths, while links inside raw HTML cards or callouts must use `.html` paths.
- **Deployment is automated**: Pushes to `master` touching `wiki/**` or `.github/workflows/wiki.yml` automatically build and deploy to GitHub Pages.
