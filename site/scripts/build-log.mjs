#!/usr/bin/env node
// Builds src/data/log.json: monthly activity for every site in src/data/sites.json.
//
// Only repositories named in sites.json are read. A repository that is not listed
// there is never fetched, counted or mentioned, so keeping a site out of the
// manifest keeps it out of the public log.
//
// Auth: LOG_TOKEN (a fine-grained, read-only token that can see the private
// repos) or GITHUB_TOKEN. Without a token only public repos can be read.
// Behind an HTTP proxy run with NODE_USE_ENV_PROXY=1.

import { readFile, writeFile } from 'node:fs/promises';
import { classifyAgents, monthOf } from './log-lib.mjs';

// Paths are relative to site/; npm run log runs from there.
const SINCE = '2025-07-01T00:00:00Z';
const RECENT = 5;

const token = process.env.LOG_TOKEN || process.env.GITHUB_TOKEN || '';
const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'sandford-systems-log',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function gh(path) {
  const res = await fetch(`https://api.github.com/${path}`, { headers });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${path}`);
  return res.json();
}

async function pages(path, max = 20) {
  const out = [];
  for (let page = 1; page <= max; page++) {
    const sep = path.includes('?') ? '&' : '?';
    const batch = await gh(`${path}${sep}per_page=100&page=${page}`);
    out.push(...batch);
    if (batch.length < 100) break;
  }
  return out;
}

function bump(map, key) {
  map.set(key, (map.get(key) ?? 0) + 1);
}

async function readRepo(repo, showTitles) {
  const commits = await pages(`repos/${repo}/commits?since=${SINCE}`);
  const months = new Map();
  const agents = new Map();
  for (const c of commits) {
    const m = monthOf(c.commit.committer?.date ?? c.commit.author?.date);
    if (!m) continue;
    bump(months, m);
    for (const a of classifyAgents(c.commit.message, c.author?.login, c.commit.author?.name)) {
      if (!agents.has(m)) agents.set(m, new Map());
      bump(agents.get(m), a);
    }
  }

  const pulls = await pages(`repos/${repo}/pulls?state=closed&sort=updated&direction=desc`, 5);
  const merged = pulls.filter((p) => p.merged_at && p.merged_at >= SINCE);
  const mergedByMonth = new Map();
  for (const p of merged) bump(mergedByMonth, monthOf(p.merged_at));
  // Pull request titles are published only for public repos, or where the
  // manifest opts in with showTitles, so private work stays private.
  const recent = !showTitles ? [] : merged
    .filter((p) => !(p.user?.type === 'Bot'))
    .sort((a, b) => b.merged_at.localeCompare(a.merged_at))
    .slice(0, RECENT)
    .map((p) => ({ title: p.title, merged: p.merged_at.slice(0, 10) }));

  return {
    commits: Object.fromEntries(months),
    agents: Object.fromEntries([...agents].map(([m, a]) => [m, Object.fromEntries(a)])),
    merged: Object.fromEntries(mergedByMonth),
    recent,
  };
}

const manifest = JSON.parse(await readFile('src/data/sites.json', 'utf8'));
const sites = new Map();
const failed = [];
for (const site of [manifest.hub, ...manifest.sites]) {
  if (!site.repo) continue;
  try {
    sites.set(site.slug, await readRepo(site.repo, site.public || site.showTitles === true));
    process.stdout.write(`read ${site.slug}\n`);
  } catch (err) {
    failed.push(site.slug);
    process.stderr.write(`skipped ${site.slug}: ${err.message}\n`);
  }
}

if (sites.size === 0) {
  process.stderr.write('No repositories could be read; keeping the existing log.json.\n');
  process.exit(process.env.CI ? 0 : 1);
}

// Keep the previous data for repos that could not be read this time (e.g. a
// token without access to one private repo) rather than dropping them.
try {
  const previous = new Map(Object.entries(JSON.parse(await readFile('src/data/log.json', 'utf8')).sites ?? {}));
  for (const slug of failed) if (previous.has(slug)) sites.set(slug, previous.get(slug));
} catch {
  // no previous log
}

const log = { generated: new Date().toISOString().slice(0, 10), since: SINCE.slice(0, 7), sites: Object.fromEntries(sites) };
await writeFile('src/data/log.json', `${JSON.stringify(log, null, 1)}\n`);
process.stdout.write(`wrote log.json for ${sites.size} sites\n`);
