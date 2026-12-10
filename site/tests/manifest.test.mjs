import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const manifest = JSON.parse(await readFile('src/data/sites.json', 'utf8'));
const STATUSES = new Set(['active', 'maintained', 'resting', 'archived']);

test('every site has the required fields and a known family and status', () => {
  const families = new Set(manifest.families.map((f) => f.id));
  for (const s of manifest.sites) {
    const fields = new Map(Object.entries(s));
    for (const k of ['slug', 'title', 'family', 'status', 'url', 'blurb']) assert.ok(fields.get(k), `${s.slug ?? '?'} is missing ${k}`);
    assert.ok(families.has(s.family), `${s.slug}: unknown family ${s.family}`);
    assert.ok(STATUSES.has(s.status), `${s.slug}: unknown status ${s.status}`);
  }
});

test('slugs are unique', () => {
  const slugs = manifest.sites.map((s) => s.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test('every site has an approved HTTPS address', () => {
  for (const s of manifest.sites) {
    const u = new URL(s.url);
    assert.equal(u.protocol, 'https:', s.slug);
    if (s.slug === 'wagtail-on-the-fence') {
      assert.equal(s.url, 'https://wagtail-on-the-fence.vercel.app/', s.slug);
      continue;
    }
    assert.ok(u.host === 'sandford.systems' || u.host.endsWith('.sandford.systems'), `${s.slug}: ${u.host}`);
  }
});

test('every family has at least one site', () => {
  for (const f of manifest.families) assert.ok(manifest.sites.some((s) => s.family === f.id), f.id);
});

test('activity log only covers listed repositories', async () => {
  const log = JSON.parse(await readFile('src/data/log.json', 'utf8'));
  const listed = new Set([manifest.hub.slug, ...manifest.sites.map((s) => s.slug)]);
  for (const slug of Object.keys(log.sites)) assert.ok(listed.has(slug), `log.json has unlisted ${slug}`);
});

test('pull request titles appear only where the manifest allows them', async () => {
  const log = JSON.parse(await readFile('src/data/log.json', 'utf8'));
  const bySlug = new Map([manifest.hub, ...manifest.sites].map((s) => [s.slug, s]));
  for (const [slug, data] of Object.entries(log.sites)) {
    const s = bySlug.get(slug);
    if (!(s.public || s.showTitles)) assert.equal(data.recent.length, 0, `${slug} is private but has titles`);
  }
});
