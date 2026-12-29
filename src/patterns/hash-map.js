export const meta = {
  id: 'hash-map', name: 'Hash Map (Two Sum)', category: 'Hashing & Stacks',
  time: 'O(n)', space: 'O(n)', mode: 'cells',
  idea: 'Store seen values in a Hash Map for O(1) complement lookups instead of scanning twice.',
  pseudo: 'seen = {}\nfor i, x in enumerate(a):\n  if target - x in seen: return [seen[target-x], i]\n  seen[x] = i',
};
export function run(a = [8, 15, 2, 11, 7, 14], target = 9) {
  const seen = new Map();
  const steps = [];
  for (let i = 0; i < a.length; i++) {
    const need = target - a[i];
    if (seen.has(need)) {
      const j = seen.get(need);
      steps.push({ values: a, active: [j, i], found: [j, i], note: `Match! ${a[j]} + ${a[i]} = ${target}` });
      return steps;
    }
    seen.set(a[i], i);
    steps.push({ values: a, active: [i], note: `x=${a[i]}, need ${need} — store in map` });
  }
  return steps;
}
