export const meta = {
  id: 'insertion-sort', name: 'Insertion Sort', category: 'Sorting',
  time: 'O(n²) / O(n) best', space: 'O(1)', mode: 'bars',
  idea: 'Grow a sorted prefix on the left by inserting each new element into its proper slot.',
  pseudo: 'for i in 1..n-1:\n  key = a[i]; j = i-1\n  while j>=0 and a[j]>key: shift right\n  a[j+1] = key',
};
export function run(input = [34, 12, 56, 9, 44, 21, 18]) {
  const a = [...input];
  const steps = [{ values: [...a], active: [0], note: 'First element is sorted' }];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      steps.push({ values: [...a], active: [j, j + 1], note: `Shift ${a[j]} right for key ${key}` });
      j--;
    }
    a[j + 1] = key;
    steps.push({ values: [...a], active: [j + 1], note: `Inserted ${key} at index ${j + 1}` });
  }
  steps.push({ values: [...a], active: [], done: true, note: 'Sorted!' });
  return steps;
}
