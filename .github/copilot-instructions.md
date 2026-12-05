# Copilot instructions: idealase.github.io

This repository is the sandford.systems hub, an Astro site in `site/`. Read `CLAUDE.md` and `README.md` first; they are the current source of truth.

- Commands run from the repo root: `npm run install:all`, `npm run dev`, `npm test`, `npm run check`, `npm run build`, `npm run lint`.
- `site/src/data/sites.json` is the only list of sites the hub may mention. Some sites on the domain are deliberately unlisted: never add, link or name a site that is not already in the manifest unless the owner asks. The build's link guard enforces this.
- Story chapters for `/log/` live in `site/src/content/chapters/` and are edited by hand.
- Keep pages static. Use the tokens in `site/src/styles/global.css`.
- Security ESLint rules are strict; fix findings rather than disabling rules.
