export const meta = {
  id: 'sliding-window', name: 'Sliding Window', category: 'Array Patterns',
  time: 'O(n)', space: 'O(1)', mode: 'cells',
  idea: 'Maintain a running window sum by adding the entering element and subtracting the leaving one.',
  pseudo: 'for r in 0..n-1:\n  sum += a[r]\n  if r >= k-1: best = max(best, sum); sum -= a[l++]',
};
export function run(a = [4, 2, 7, 1, 8, 3, 5, 6], k = 3) {
  const steps = [];
  let sum = 0, best = -Infinity;
  for (let r = 0; r < a.length; r++) {
    sum += a[r];
    if (r >= k - 1) {
      const l = r - k + 1;
      best = Math.max(best, sum);
      const idxs = Array.from({ length: k }, (_, x) => l + x);
      steps.push({ values: a, active: idxs, note: `Window [${l}..${r}] sum = ${sum} · Best = ${best}` });
      sum -= a[l];
    }
  }
  return steps;
}
