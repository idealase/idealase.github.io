// Allowlist logic for check-dist, kept pure so it can be tested.

// Paths that belong to the hub itself, plus project pages that predate the
// manifest and are linked from the 2025 legacy pages.
const HUB_PATHS = new Set(['', 'work', 'log', 'writing', 'about', 'shared', 'sites.json']);

export function allowedTargets(manifest) {
  const paths = new Set(HUB_PATHS);
  const hosts = new Set(['sandford.systems', 'www.sandford.systems']);
  const repos = new Set([manifest.hub.repo.toLowerCase()]);
  for (const s of manifest.sites) {
    const u = new URL(s.url);
    if (u.host === 'www.sandford.systems' || u.host === 'sandford.systems') {
      paths.add(u.pathname.split('/')[1].toLowerCase());
    } else {
      hosts.add(u.host.toLowerCase());
    }
    if (s.repo) repos.add(s.repo.toLowerCase());
  }
  return { paths, hosts, repos };
}

/** For grep -E: sandford.systems addresses and idealase GitHub repositories. */
export const LINK_PATTERN = '[a-z0-9.-]*sandford\\.systems(/[^"\'<> )]*)?|github\\.com/idealase/[a-z0-9._-]+|(href|src|action)=("[^"]*"|\'[^\']*\')';

const HUB_ORIGIN = 'https://www.sandford.systems/';

/**
 * Turn one extracted match into an absolute URL to check. Attribute matches
 * (href="..." and friends) are resolved against the page they appear on, so a
 * relative or root-relative link to an unlisted project is checked like any
 * other. Returns null for links that cannot point at a site (anchors, mailto).
 */
export function resolveLink(match, distFile) {
  const attr = /^(?:href|src|action)=["'](.*)["']$/i.exec(match);
  if (!attr) return match;
  const value = attr[1].trim();
  if (value === '' || value.startsWith('#') || /^(?:mailto|tel|sms|javascript|data|blob):/i.test(value)) return null;
  const page = new URL(distFile.replace(/^dist\//, ''), HUB_ORIGIN);
  try {
    return new URL(value, page).href;
  } catch {
    return null;
  }
}

const SANDFORD = /\b[a-z0-9.-]*sandford\.systems/gi;
const PATH = /^\/[^\s"'<>)\]]*/;
const GITHUB = /github\.com\/(idealase\/[a-z0-9._-]+)/gi;

export function findViolations(text, allowed) {
  const out = new Set();
  for (const m of text.matchAll(SANDFORD)) {
    const host = m[0].toLowerCase();
    const path = PATH.exec(text.slice(m.index + m[0].length, m.index + m[0].length + 200))?.[0];
    if (!allowed.hosts.has(host)) {
      out.add(host);
      continue;
    }
    if (host === 'www.sandford.systems' || host === 'sandford.systems') {
      const first = (path ?? '/').split('/')[1].split(/[?#]/)[0].toLowerCase().replace(/\.html$/, '');
      if (!allowed.paths.has(first)) out.add(`${host}/${first}`);
    }
  }
  for (const m of text.matchAll(GITHUB)) {
    const repo = m[1].toLowerCase().replace(/\.git$/, '');
    if (!allowed.repos.has(repo)) out.add(`github.com/${repo}`);
  }
  return [...out];
}
