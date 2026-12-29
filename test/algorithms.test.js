import test from 'node:test';
import assert from 'node:assert/strict';
import { bubbleSortSteps, insertionSortSteps, binarySearchSteps, bfsSteps } from '../src/algorithms.js';

test('bubbleSortSteps sorts array deterministically', () => {
  const steps = bubbleSortSteps([5, 1, 4, 2, 8]);
  assert.deepEqual(steps.at(-1).array, [1, 2, 4, 5, 8]);
});

test('insertionSortSteps handles duplicates and reversed input', () => {
  const steps = insertionSortSteps([3, 3, 2, 1]);
  assert.deepEqual(steps.at(-1).array, [1, 2, 3, 3]);
});

test('binarySearchSteps finds target and reports missing target', () => {
  assert.equal(binarySearchSteps([2, 4, 6, 8, 10], 8).at(-1).index, 3);
  assert.equal(binarySearchSteps([2, 4, 6, 8, 10], 5).at(-1).found, false);
});

test('bfsSteps traverses graph in breadth-first order', () => {
  const steps = bfsSteps({ A: ['B', 'C'], B: ['D'], C: [], D: [] }, 'A');
  assert.deepEqual(steps.at(-1).order, ['A', 'B', 'C', 'D']);
});
