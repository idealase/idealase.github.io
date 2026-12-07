import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compassBearing } from '../src/lib/bearing.mjs';

test('compass bearings start at north and turn clockwise in screen coordinates', () => {
  for (const [x, y, degrees] of [
    [0, -5, 0], [1, -1, 45], [5, 0, 90], [1, 1, 135],
    [0, 5, 180], [-1, 1, 225], [-5, 0, 270], [-1, -1, 315],
  ]) assert.equal(compassBearing(x, y), degrees);
});

test('the dial keeps its previous bearing at the pivot and wraps rounded north', () => {
  assert.equal(compassBearing(0, 0), null);
  assert.equal(compassBearing(-0.001, -1), 0);
});
