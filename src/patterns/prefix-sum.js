export const meta = {
  id: 'prefix-sum', name: 'Prefix Sum', category: 'Array Patterns',
  time: 'O(n) build / O(1) query', space: 'O(n)', mode: 'cells',
  idea: 'Precompute running cumulative totals so any range sum [l..r] is answered in O(1) time.',
  pseudo: 'p[0] = a[0]\nfor i in 1..n-1: p[i] = p[i-1] + a[i]\nsum(l,r) = p[r] - (l>0 ? p[l-1] : 0)',
};
export function run(a = [3, 1, 4, 2, 5, 2]) {
  const p = [];
  const steps = [];
  let acc = 0;
  for (let i = 0; i < a.length; i++) {
    acc += a[i];
    p.push(acc);
    steps.push({ values: [...p], active: [i], note: `prefix[${i}] = ${acc} (added ${a[i]})` });
  }
  steps.push({ values: [...p], active: [1, 4], found: [4], note: `Range sum [2..4] = ${p[4]} - ${p[1]} = ${p[4] - p[1]}` });
  return steps;
}
