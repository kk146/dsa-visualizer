export const meta = {
  id: 'kadane', name: "Kadane's Algorithm", category: 'Array Patterns',
  time: 'O(n)', space: 'O(1)', mode: 'cells',
  idea: 'At each element, either extend the current subarray or restart fresh from the current element.',
  pseudo: 'cur = max(x, cur + x)\nbest = max(best, cur)',
};
export function run(a = [-2, 1, -3, 4, -1, 2, 1, -5, 4]) {
  let cur = a[0], best = a[0];
  const steps = [{ values: a, active: [0], note: `Start: cur=${cur}, best=${best}` }];
  for (let i = 1; i < a.length; i++) {
    cur = Math.max(a[i], cur + a[i]);
    best = Math.max(best, cur);
    steps.push({ values: a, active: [i], found: cur === best ? [i] : [], note: `i=${i} (${a[i]}): cur=${cur}, best=${best}` });
  }
  return steps;
}
