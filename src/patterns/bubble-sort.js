export const meta = {
  id: 'bubble-sort', name: 'Bubble Sort', category: 'Sorting',
  time: 'O(n²)', space: 'O(1)', mode: 'bars',
  idea: 'Repeatedly swap adjacent out-of-order elements so the largest values bubble to the end.',
  pseudo: 'for i in 0..n-1:\n  for j in 0..n-i-2:\n    if a[j] > a[j+1]: swap(a[j], a[j+1])',
};
export function run(input = [42, 17, 65, 23, 8, 51, 31]) {
  const a = [...input];
  const steps = [{ values: [...a], active: [], note: 'Initial array' }];
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      const swap = a[j] > a[j + 1];
      steps.push({ values: [...a], active: [j, j + 1], note: swap ? `Swap ${a[j]} & ${a[j + 1]}` : `Keep ${a[j]} & ${a[j + 1]}` });
      if (swap) [a[j], a[j + 1]] = [a[j + 1], a[j]];
    }
  }
  steps.push({ values: [...a], active: [], done: true, note: 'Sorted!' });
  return steps;
}
