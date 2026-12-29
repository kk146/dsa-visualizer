export const meta = {
  id: 'merge-sort', name: 'Merge Sort', category: 'Sorting',
  time: 'O(n log n)', space: 'O(n)', mode: 'bars',
  idea: 'Divide the array in half recursively, sort each half, then merge sorted halves in linear time.',
  pseudo: 'mergeSort(l, r):\n  mid = (l+r)/2\n  mergeSort(l, mid); mergeSort(mid+1, r)\n  merge(l, mid, r)',
};
export function run(input = [38, 27, 43, 10, 52, 16, 48]) {
  const a = [...input];
  const steps = [{ values: [...a], active: [], note: 'Initial unsorted array' }];
  function merge(l, m, r) {
    const left = a.slice(l, m + 1);
    const right = a.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
      a[k] = left[i] <= right[j] ? left[i++] : right[j++];
      steps.push({ values: [...a], active: [k], note: `Merged ${a[k]} into index ${k}` });
      k++;
    }
    while (i < left.length) { a[k] = left[i++]; steps.push({ values: [...a], active: [k], note: `Copy left ${a[k]}` }); k++; }
    while (j < right.length) { a[k] = right[j++]; steps.push({ values: [...a], active: [k], note: `Copy right ${a[k]}` }); k++; }
  }
  function sort(l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    sort(l, m); sort(m + 1, r); merge(l, m, r);
  }
  sort(0, a.length - 1);
  steps.push({ values: [...a], active: [], done: true, note: 'Sorted in O(n log n)!' });
  return steps;
}
