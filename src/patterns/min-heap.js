export const meta = {
  id: 'min-heap', name: 'Min-Heap / Top-K', category: 'Hashing & Stacks',
  time: 'O(n log n)', space: 'O(n)', mode: 'bars',
  idea: 'Binary heap always keeps the smallest element at the root for O(log n) push and extract-min.',
  pseudo: 'heap.push(x): bubble up\nextractMin(): swap root with last, pop, sink down',
};
export function run(input = [35, 12, 48, 7, 29, 19]) {
  const heap = [];
  const steps = [];
  for (const x of input) {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
    steps.push({ values: [...heap], active: [i], note: `Push ${x} → min root is ${heap[0]}` });
  }
  return steps;
}
