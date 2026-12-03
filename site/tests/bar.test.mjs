import { test } from 'node:test';
import assert from 'node:assert/strict';
import { barModel, barHtml } from '../public/shared/sandford-bar.js';

const manifest = {
  home: 'https://www.sandford.systems/',
  families: [{ id: 'f', title: 'Family <One>' }, { id: 'g', title: 'Solo' }],
  sites: [
    { slug: 'a', title: 'A', family: 'f', url: 'https://www.sandford.systems/a/' },
    { slug: 'b', title: 'B', family: 'f', url: 'https://www.sandford.systems/b/' },
    { slug: 'c', title: 'C', family: 'f', url: 'https://www.sandford.systems/c/' },
    { slug: 'z', title: 'Z', family: 'g', url: 'https://www.sandford.systems/z/' },
  ],
};

test('a listed site gets its family, position and wrapping neighbours', () => {
  const m = barModel(manifest, 'a');
  assert.equal(m.family.url, 'https://www.sandford.systems/work/#f');
  assert.deepEqual(m.position, { index: 1, count: 3 });
  assert.equal(m.prev.slug, 'c');
  assert.equal(m.next.slug, 'b');
});

test('a site alone in its family gets no neighbours', () => {
  const m = barModel(manifest, 'z');
  assert.equal(m.prev, null);
  assert.equal(m.position, null);
});

test('an unknown site, or no manifest, shows only the link home', () => {
  assert.equal(barModel(manifest, 'nope').site, null);
  assert.equal(barModel(null, 'a').site, null);
  const html = barHtml(barModel(null, 'a'));
  assert.match(html, /sandford\.systems/);
  assert.doesNotMatch(html, /class="fam"/);
});

test('titles are escaped', () => {
  assert.match(barHtml(barModel(manifest, 'b')), /Family &lt;One&gt;/);
});
