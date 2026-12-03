# sandford.systems

> *"A small hub of simulations and games, built entirely from vibes."*

## 🌀 The Vibe-Coded Manifesto

This website is a **living experiment in emergent development** — a site that documents its own creation through intuition, AI collaboration, and the pure joy of building without rigid blueprints. It started as a portfolio and became a showcase of what happens when you let aesthetic instinct drive technical decisions.

### What is "Vibe Coding"?

Vibe coding is the practice of building software through feeling rather than feature lists. Instead of detailed specifications, we start with prompts like:
- *"Make it feel like walking through a dream"*
- *"Add something that slowly breaks apart if you stare at it too long"*
- *"This needs to breathe more"*

This project demonstrates how **AI-assisted development** can transform abstract creative vision into functional, modern web applications — one prompt at a time.

## 🗺️ The Story So Far

What began as three static pages in July 2025 is now the front door to more than a dozen simulations, games and tools, each in its own repository and at its own address on sandford.systems. The full story is told in chapters on the site's [Log](https://www.sandford.systems/log/); the chapters themselves live in [`site/src/content/chapters/`](site/src/content/chapters/) and are meant to be edited by hand.

1. **First light** (Apr to Aug 2025). Static HTML, a cool-night palette, a password page with its backdoors left in on purpose. Then 117 commits in August as the site became a React SPA with a small army of security scanners, mostly written by Copilot's coding agent.
2. **A cabinet of curiosities** (Sep to Nov 2025). A WebGL terminal, decrypting text, essays, a DOS hangman, a Python game running in the browser.
3. **Small machines** (Dec 2025 to Feb 2026). The first standalone sites: M-E Net, Bucket Flow Calculus, the spider that became a template for an ant, an eagle and an elephant, and the first attempt at a game about data centres.
4. **The harness** (Feb 2026). Bolsard Codex, built in a day by an orchestrating agent and four sub-agents with strict TDD and schema-first contracts.
5. **The plan, and the quiet** (Mar to Aug 2026). Eighty-six issues filed in one sweep, an agentic SDLC playbook, and then six quiet months.
6. **Silicon Acres** (Sep 2026). The second data-centre game, and the pattern every later game reused: a pure, deterministic, seeded simulation kept apart from what draws it.
7. **One spec, three builds** (Oct 2026). Silicon Acres rewritten as one brief and built three times in an hour; then rebuilt warm and small as Little Silicon.
8. **Ask once, move on** (Nov to Dec 2026). Deploy Friday: describe one thing, an agent ships it, then the next.
9. **Gathering in** (Dec 2026). Every repository inventoried and sorted into families; this hub rebuilt on Astro around one manifest; the Log taught to read its own history.

## 🏗️ How It Fits Together

```
site/
  src/data/sites.json      → the manifest: every site the hub may mention, by family
  src/data/log.json        → monthly activity per listed repo, generated from git history
  src/content/chapters/    → the story, one markdown file per chapter
  src/pages/               → Home, Work, Log, Writing, About, /sites.json
  public/shared/sandford-bar.js → shared header that listed sites can load
  public/*.html, css/, js/ → the original 2025 static pages, at their old addresses
  scripts/build-log.mjs    → regenerates log.json from the GitHub API
  scripts/check-dist.mjs   → post-build link guard
```

**`sites.json` is the single source of truth.** The Work page, the home page, the `/sites.json` endpoint read by the shared header, and the Log generator all read it. A site that is not in it does not exist as far as the hub is concerned: it is not listed, not linked, and its repository is never read for the Log.

**Some sites are deliberately unlisted.** Never add a site to the manifest, the chapters, or any page unless it is meant to be found from here. The post-build link guard fails the build if the hub links to any sandford.systems address or `idealase` repository that is not in the manifest. It is an allowlist, so unlisted sites never need to be named in this public repository.

**The shared header.** A listed site can add a slim bar linking home, to its family and to its neighbours:

```html
<sandford-bar site="deployfriday"></sandford-bar>
<script type="module" src="https://www.sandford.systems/shared/sandford-bar.js"></script>
```

It renders in a shadow root, follows the viewer's light or dark preference, and falls back to a plain link home if the manifest cannot be fetched. Only add it to listed sites.

**The Log.** `npm run log` reads commit counts, merged pull requests and agent co-author lines for every repository in the manifest and writes `log.json`. Agents are recorded only as Copilot, Claude or Codex, never by model. Pull request titles are kept only for public repositories or where a site sets `showTitles`. The weekly deploy refreshes it when the `LOG_TOKEN` secret holds a fine-grained, read-only token; without it the committed file is used.

## 🚀 Running It

```bash
npm run install:all   # root lint tooling + site dependencies
npm run dev           # http://localhost:4321
npm test              # unit tests for the manifest, log helpers, link guard and header
npm run check         # astro check (types)
npm run build         # build to site/dist, then run the link guard
npm run lint          # security-focused ESLint on scripts, tests and the shared header
npm run log           # refresh site/src/data/log.json (needs GITHUB_TOKEN or LOG_TOKEN)
```

Node 22.12 or later.

## 🌊 Deployment

`.github/workflows/main.yml` builds and checks every pull request, and deploys `site/dist` to GitHub Pages on every push to `main`, every Monday morning in Perth, and on demand. The custom domain is set in the repository's Pages settings. Every other site on sandford.systems deploys from its own repository to `sandford.systems/<repo>/`, or runs on the home server behind its own subdomain.

## 📈 Future Vibes

Potential directions for continued exploration:

- **Psychic Mirror Feature** - Pages that adapt to user responses to abstract questions
- **Ambient Sound Integration** - Background audio that shifts with page content
- **Interactive Poetry** - Text that responds to cursor proximity
- **Seasonal Themes** - Aesthetic shifts based on time and weather
- **Memory System** - Site remembers and evolves with repeat visitors

## 📜 License & Philosophy

This project is **open source** and available for personal use. More importantly, it's an invitation to explore the intersection of human creativity and AI capability.

The code is the artifact, but the **vibe is the art**.

---

*Built with VS Code Copilot Agent Mode, one prompt at a time. 🤖✨*