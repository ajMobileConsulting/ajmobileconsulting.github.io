# ajmobileconsulting.github.io - Overview

Repo owner: ajMobileConsulting (Lou, Digital Done 4 You). Last updated 2026-12-05 by Claude.

## Status

Paused, unfinished. GitHub Pages is set to build from a GitHub Actions workflow, but the repo has no workflow file, so what the live URL shows now is unknown.

Lou (2026-12-04) asked to keep old and practice repos, not archive them: "some projects we can finish and polish together for iOS review when needed". If this one is picked up, the same iOS standards as the active apps apply (tests, zero warnings, HIG, App Review rules).

## What it is

Lou's developer portfolio site, started from the Astro "portfolio" starter (2025-10-12).

| Question | Answer |
|---|---|
| Who it's for | Clients and employers who want to see Lou's work. |
| Why it exists | Revenue: a portfolio supports Digital Done 4 You client work. Not finished: `src/content/work/` still holds the starter's sample projects. |
| Tech | Astro, Tailwind (`@tailwindcss/vite`), TypeScript. |
| Services / data | GitHub Pages: https://ajmobileconsulting.github.io/ |
| Where it runs live | GitHub Pages (state unknown, see Status). |

## File map

| Path | What |
|---|---|
| `src/pages/` | Home, about, work, 404 |
| `src/components/` | Hero, nav, grid, skills, contact CTA... |
| `src/content/work/` | Portfolio entries (starter samples) |
| `public/` | Static files |
| `package.json` | `dev`, `build`, `preview` scripts |

## More

- [ROADMAP.md](ROADMAP.md) - what is next (no active work)
