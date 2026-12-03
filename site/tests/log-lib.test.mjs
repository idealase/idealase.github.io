import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyAgents, monthOf, monthRange, level } from '../scripts/log-lib.mjs';

test('monthOf takes the year and month', () => {
  assert.equal(monthOf('2026-12-03T08:56:00Z'), '2026-12');
  assert.equal(monthOf(undefined), null);
});

test('classifyAgents reads authors and co-author trailers, case-insensitively', () => {
  const msg = 'Fix it\n\nCo-Authored-By: Claude Something <noreply@example.com>\nco-authored-by: Copilot <x@y>';
  assert.deepEqual(classifyAgents(msg).sort(), ['claude', 'copilot']);
  assert.deepEqual(classifyAgents('plain', 'copilot-swe-agent[bot]'), ['copilot']);
  assert.deepEqual(classifyAgents('x', 'brodie', 'Brodie'), []);
  assert.deepEqual(classifyAgents('x\n\nCo-authored-by: OpenAI Codex <c@d>'), ['codex']);
});

test('monthRange is inclusive and crosses years', () => {
  assert.deepEqual(monthRange('2025-11', '2026-02'), ['2025-11', '2025-12', '2026-01', '2026-02']);
});

test('level buckets counts', () => {
  assert.deepEqual([0, 1, 5, 6, 15, 16, 40, 41].map(level), [0, 1, 1, 2, 2, 3, 3, 4]);
});
