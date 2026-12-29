export const meta = {
  id: 'two-pointers', name: 'Two Pointers', category: 'Array Patterns',
  time: 'O(n)', space: 'O(1)', mode: 'cells',
  idea: 'Move left and right pointers inward on a sorted array to find a target pair without nested loops.',
  pseudo: 'l = 0, r = n-1\nwhile l < r:\n  sum = a[l] + a[r]\n  if sum == target: return [l, r]\n  sum < target ? l++ : r--',
};
export function run(a = [2, 5, 7, 11, 15, 19], target = 18) {
  const steps = [];
  let l = 0, r = a.length - 1;
  while (l < r) {
    const sum = a[l] + a[r];
    if (sum === target) {
      steps.push({ values: a, active: [l, r], found: [l, r], note: `Found! a[${l}]+${a[r]} = ${target}` });
      return steps;
    }
    steps.push({ values: a, active: [l, r], note: `${a[l]} + ${a[r]} = ${sum} (${sum < target ? 'move left →' : '← move right'})` });
    if (sum < target) l++; else r--;
  }
  steps.push({ values: a, active: [], note: 'No pair found' });
  return steps;
}
