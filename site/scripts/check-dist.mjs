#!/usr/bin/env node
// Post-build guard: every sandford.systems address and every idealase GitHub
// repository linked from the built hub must belong to a site in
// src/data/sites.json (or be the hub itself). Anything else fails the build.
//
// This is an allowlist on purpose. Sites that are meant to stay unlisted are
// simply absent from the manifest, so this check catches them without the
// public repository ever having to name them.
//
// Relative and root-relative href/src/action values are resolved against
// their page first, so they are held to the same allowlist.
//
// Run from site/ after a build, with the links extracted by grep:
//   grep -rHoiE "$(node scripts/check-dist.mjs --pattern)" dist | node scripts/check-dist.mjs

import { readFile, readdir } from 'node:fs/promises';
import { allowedTargets, findViolations, resolveLink, LINK_PATTERN } from './check-lib.mjs';

if (process.argv.includes('--pattern')) {
  process.stdout.write(LINK_PATTERN);
  process.exit(0);
}

const manifest = JSON.parse(await readFile('src/data/sites.json', 'utf8'));
const allowed = allowedTargets(manifest);
// Anything the hub itself publishes at its top level is its own path.
for (const name of await readdir('dist')) allowed.paths.add(name.replace(/\.html$/, '').toLowerCase());

let input = '';
for await (const chunk of process.stdin) input += chunk;

const problems = new Set();
let links = 0;
for (const line of input.split('\n')) {
  const at = line.indexOf(':');
  if (at < 0) continue;
  links++;
  const file = line.slice(0, at);
  const target = resolveLink(line.slice(at + 1), file);
  if (!target) continue;
  for (const v of findViolations(target, allowed)) problems.add(`${file}: ${v}`);
}

if (problems.size) {
  process.stderr.write(`Links to sites that are not in sites.json:\n  ${[...problems].join('\n  ')}\n`);
  process.exit(1);
}
if (links === 0) {
  process.stderr.write('check-dist: no links found; was the build run and the grep piped in?\n');
  process.exit(1);
}
process.stdout.write(`check-dist: ${links} links checked, all listed\n`);
