import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowedTargets, findViolations, resolveLink } from '../scripts/check-lib.mjs';

const manifest = {
  hub: { slug: 'hub', repo: 'idealase/idealase.github.io' },
  sites: [
    { slug: 'a', url: 'https://www.sandford.systems/listed-game/', repo: 'idealase/listed-game' },
    { slug: 'b', url: 'https://sub.sandford.systems', repo: 'idealase/sub' },
  ],
};
const allowed = allowedTargets(manifest);

test('listed paths, hosts and repos pass', () => {
  const html = 'https://www.sandford.systems/listed-game/ https://sub.sandford.systems https://www.sandford.systems/log/ github.com/idealase/listed-game https://www.sandford.systems/';
  assert.deepEqual(findViolations(html, allowed), []);
});

test('unlisted paths, subdomains and repos are caught', () => {
  const html = 'https://www.sandford.systems/hidden-thing/ https://other.sandford.systems github.com/idealase/hidden-thing';
  assert.deepEqual(findViolations(html, allowed).sort(), ['github.com/idealase/hidden-thing', 'other.sandford.systems', 'www.sandford.systems/hidden-thing'].sort());
});

test('relative and root-relative links are resolved against their page and checked', () => {
  const check = (match, file) => findViolations(resolveLink(match, file), allowed);
  assert.deepEqual(check('href="/hidden-thing/"', 'dist/index.html'), ['www.sandford.systems/hidden-thing']);
  assert.deepEqual(check('href="../hidden-thing/"', 'dist/work/index.html'), ['www.sandford.systems/hidden-thing']);
  assert.deepEqual(check('href="/listed-game/"', 'dist/index.html'), []);
  assert.deepEqual(check('href="/log/"', 'dist/work/index.html'), []);
});

test('anchors and non-web links are skipped', () => {
  for (const m of ['href="#main"', 'href="mailto:a@b.c"', 'href=""', 'src=\'data:image/png;base64,xx\'']) assert.equal(resolveLink(m, 'dist/index.html'), null);
});
