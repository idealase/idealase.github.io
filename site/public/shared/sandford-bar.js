// <sandford-bar>: the shared header for sites listed on sandford.systems.
//
// Usage, at the top of a listed site's <body>:
//   <sandford-bar site="deployfriday"></sandford-bar>
//   <script type="module" src="https://www.sandford.systems/shared/sandford-bar.js"></script>
//
// It reads /sites.json from the hub and shows a link home, the site's family and
// its neighbours in that family. If the manifest cannot be fetched, or the site
// is not in it, the bar shows only the link home. It never blocks the page.
//
// Only add it to sites that are meant to be found from the hub.

const HOME = 'https://www.sandford.systems/';

/** Pure: what the bar should show for `slug`, given the public manifest. */
export function barModel(manifest, slug) {
  const home = manifest?.home || HOME;
  const sites = Array.isArray(manifest?.sites) ? manifest.sites : [];
  const site = sites.find((s) => s.slug === slug);
  if (!site) return { home, site: null };
  const family = (manifest.families || []).find((f) => f.id === site.family) || null;
  const siblings = sites.filter((s) => s.family === site.family);
  const i = siblings.indexOf(site);
  const n = siblings.length;
  return {
    home,
    site,
    family: family && { id: family.id, title: family.title, url: `${home}work/#${family.id}` },
    position: n > 1 ? { index: i + 1, count: n } : null,
    prev: n > 1 ? siblings[(i - 1 + n) % n] : null,
    next: n > 1 ? siblings[(i + 1) % n] : null,
  };
}

const ENTITIES = new Map([['&', '&amp;'], ['<', '&lt;'], ['>', '&gt;'], ['"', '&quot;'], ['\'', '&#39;']]);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ENTITIES.get(c));

/** Pure: the bar's inner HTML for a model. */
export function barHtml(model) {
  const parts = [`<a class="home" href="${esc(model.home)}"><span class="dot"></span>sandford.systems</a>`];
  if (model.site && model.family) {
    parts.push(`<a class="fam" href="${esc(model.family.url)}">${esc(model.family.title)}${model.position ? ` <span class="pos">${model.position.index}/${model.position.count}</span>` : ''}</a>`);
  }
  if (model.prev && model.next) {
    parts.push(
      `<span class="nav"><a href="${esc(model.prev.url)}" title="${esc(model.prev.title)}" aria-label="Previous in family: ${esc(model.prev.title)}">‹</a>` +
        `<a href="${esc(model.next.url)}" title="${esc(model.next.title)}" aria-label="Next in family: ${esc(model.next.title)}">›</a></span>`,
    );
  }
  return parts.join('');
}

const STYLE = `
:host { all: initial; display: block; font: 500 13px/1 "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --bar-bg: #1d1d1d; --bar-fg: #d8dee9; --bar-muted: #8f99a8; --bar-accent: #88c0d0; --bar-line: #3a3f4b; }
@media (prefers-color-scheme: light) { :host { --bar-bg: #f3f5f8; --bar-fg: #1f2530; --bar-muted: #576173; --bar-accent: #2f7387; --bar-line: #d5dce6; } }
nav { display: flex; align-items: center; gap: 14px; min-height: 32px; box-sizing: border-box;
  padding: 0 max(12px, env(safe-area-inset-right, 0px)) 0 max(12px, env(safe-area-inset-left, 0px));
  background: var(--bar-bg); color: var(--bar-fg); border-bottom: 1px solid var(--bar-line); }
a { color: inherit; text-decoration: none; }
a:hover { color: var(--bar-accent); }
a:focus-visible { outline: 2px solid var(--bar-accent); outline-offset: 2px; border-radius: 2px; }
.home { display: inline-flex; align-items: center; gap: 7px; font-weight: 600; }
.dot { width: 7px; height: 7px; border-radius: 50%; background: var(--bar-accent); }
.fam { color: var(--bar-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.pos { font-variant-numeric: tabular-nums; opacity: .8; }
.nav { margin-left: auto; display: inline-flex; gap: 4px; }
.nav a { display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 4px; font-size: 16px; color: var(--bar-muted); }
.nav a:hover { background: var(--bar-line); color: var(--bar-fg); }
`;

if (typeof customElements !== 'undefined' && !customElements.get('sandford-bar')) {
  const manifestUrl = new URL('../sites.json', import.meta.url).href;
  let manifestPromise;
  const loadManifest = () =>
    (manifestPromise ??= fetch(manifestUrl, { credentials: 'omit' })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null));

  customElements.define(
    'sandford-bar',
    class extends HTMLElement {
      connectedCallback() {
        if (this.shadowRoot) return;
        const root = this.attachShadow({ mode: 'open' });
        const render = (model) => {
          root.innerHTML = `<style>${STYLE}</style><nav aria-label="sandford.systems">${barHtml(model)}</nav>`;
        };
        render({ home: HOME, site: null });
        loadManifest().then((m) => m && render(barModel(m, this.getAttribute('site'))));
      }
    },
  );
}
