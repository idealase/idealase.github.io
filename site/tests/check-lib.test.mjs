import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowedTargets, findViolations } from '../scripts/check-lib.mjs';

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
