import test from 'node:test';
import assert from 'node:assert/strict';
import { PATTERNS } from '../src/patterns/index.js';

test('registry exposes 19 distinct interview DSA patterns', () => {
  assert.equal(PATTERNS.length, 19);
  const ids = new Set(PATTERNS.map((p) => p.meta.id));
  assert.equal(ids.size, 19);
});

for (const p of PATTERNS) {
  test(`pattern ${p.meta.id} produces valid step frames`, () => {
    const steps = p.run();
    assert.ok(Array.isArray(steps) && steps.length >= 2);
    assert.ok(typeof steps[0].note === 'string' && steps[0].note.length > 0);
  });
}
