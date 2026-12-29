export const meta = {
  id: 'subsets-backtracking', name: 'Subsets (Backtracking)', category: 'Greedy & Backtracking',
  time: 'O(n · 2ⁿ)', space: 'O(n)', mode: 'cells',
  idea: 'At each element choose either include or skip, recording every subset along the decision tree.',
  pseudo: 'bt(i, path):\n  res.push([...path])\n  for j in i..n-1: path.push(a[j]); bt(j+1, path); path.pop()',
};
export function run(a = [1, 2, 3]) {
  const res = [];
  const steps = [];
  function bt(i, path) {
    const label = '{' + path.join(',') + '}';
    res.push(label);
    steps.push({ values: [...res], active: [res.length - 1], note: `Add subset ${label}` });
    for (let j = i; j < a.length; j++) {
      path.push(a[j]);
      bt(j + 1, path);
      path.pop();
    }
  }
  bt(0, []);
  return steps;
}
