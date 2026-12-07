# Computer Literacy

This public repository is for a free self-paced computer literacy website. Read `README.md` and `docs/project.md` before making changes. Do not commit secrets, private information, or material without appropriate permission.

## Current state

The Astro site contains English lessons, a catalog, quizzes, device preferences, and local progress import/export. Translation infrastructure is in place; additional languages require reviewed content and interface text. The hosting configuration is present but has not been applied.

## Commands

- `just install` installs the pinned tools, npm dependencies, and hooks.
- `just dev` runs the local Astro development server.
- `just check` runs formatting, Astro diagnostics, tests, a production build, infrastructure checks, actionlint, and a working-tree secret scan.
- `just hooks` checks tracked files using the pre-commit hooks.

Weekly Dependabot updates cover npm and GitHub Actions. The scheduled version check covers the pins in `mise.toml`. TypeScript major updates are held below 7 until `@astrojs/check` supports them, checked 2026-12-06.

## Conventions

- Follow the workspace AGENTS.md for reviews, commits, cloud writes, and production approval.
- Source code is MIT; original educational content is CC BY 4.0. Check licenses and attribution for third-party resources.
- Keep lessons accessible, practical, and usable without external accounts. Treat embedded third-party resources as optional enhancements.
- Preserve permanent lesson IDs, revision URLs, and imported progress once these features are implemented.
- Production deployment and DNS changes require separate explicit approval. The project name is not an approved domain name.
