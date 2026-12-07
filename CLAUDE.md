# idealase.github.io

## Quick Reference
- **Install**: `npm run install:all` (root lint tooling + `site/` deps)
- **Dev server**: `npm run dev` → http://localhost:4321
- **Test**: `npm test` (node:test, `site/tests/*.test.mjs`)
- **Type check**: `npm run check` (`astro check`)
- **Build**: `npm run build` (Astro → `site/dist`, then the link guard)
- **Lint**: `npm run lint` (security ESLint on `site/scripts`, `site/tests`, `site/public/shared`)
- **Refresh the Log**: `npm run log` (GitHub API; needs a token)
- **Deploy**: push to `main` → `.github/workflows/main.yml` → GitHub Pages (also weekly)

## Architecture
The hub for sandford.systems, built with Astro in `site/`. Every other site deploys from its own repo.

```
site/src/data/sites.json     → manifest of every site the hub may mention (single source of truth)
site/src/data/log.json       → generated activity per listed repo
site/src/content/chapters/   → the hand-written story shown on /log/
site/src/pages/              → index, work, log, writing, about, 404, sites.json endpoint
site/public/shared/sandford-bar.js → shared header web component for listed sites
site/public/*.html, css/, js/, dev-work/ → original 2025 static pages at their old URLs
site/scripts/                → build-log, check-dist (link guard) and their pure libs
```

## Privacy rule (do not break)
- Some sites on sandford.systems are deliberately **unlisted**. The hub, the shared header, the Log and anything generated from git history must only ever mention sites in `sites.json`.
- Never add a site to the manifest, a chapter, a page or a commit/PR description unless the owner has said it should be found from the hub. Never name unlisted sites in this public repo, including in tests or config.
- `npm run build` fails if the built hub links to any sandford.systems path, subdomain or `idealase` repo not in the manifest (allowlist in `site/scripts/check-lib.mjs`).
- `log.json` keeps PR titles only for public repos or sites with `showTitles: true`. Agents are recorded as `claude`/`copilot`/`codex` only, never model names.

## Key Conventions
- **Palette**: Nord-inspired, night-first — `#88c0d0` frost, `#5e81ac` storm, `#1d1d1d` bg, `#e1e1e1` text; light theme via `prefers-color-scheme`
- **Type**: Georgia (display), system sans (body), system monospace (data)
- **Styling**: global tokens in `site/src/styles/global.css`, scoped `<style>` in `.astro` files
- **No client JS by default**: pages are static; the old hash-route redirect and the homepage arrow dial are small exceptions
- **Chapters**: use plain, specific prose; facts must be checkable from git history

## Common Pitfalls
- Run npm scripts from the repo root (they delegate with `npm --prefix site`) or from `site/`
- Site scripts use paths relative to `site/` (the security lint forbids non-literal fs paths)
- Security ESLint plugins (`no-secrets`, `security`) are strict — fix findings, don't disable rules
- Old `/#/route` links are redirected by the inline script on the home page

## Sensitive Files
Do not read, log, or commit: any `.env` files, credentials, secrets, tokens.
