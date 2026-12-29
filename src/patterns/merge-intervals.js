export const meta = {
  id: 'merge-intervals', name: 'Merge Intervals', category: 'Greedy & Backtracking',
  time: 'O(n log n)', space: 'O(n)', mode: 'cells',
  idea: 'Sort intervals by start time, then merge any interval that overlaps the previous end time.',
  pseudo: 'sort by start\nfor [s,e] in intervals:\n  if s <= last.end: last.end = max(last.end, e)\n  else push([s,e])',
};
export function run(input = [[1, 3], [2, 6], [8, 10], [9, 12], [15, 18]]) {
  const sorted = [...input].sort((a, b) => a[0] - b[0]);
  const out = [sorted[0].slice()];
  const fmt = (arr) => arr.map(([s, e]) => `[${s},${e}]`);
  const steps = [{ values: fmt(out), active: [0], note: `Start with ${fmt(out)[0]}` }];
  for (let i = 1; i < sorted.length; i++) {
    const [s, e] = sorted[i];
    const last = out[out.length - 1];
    if (s <= last[1]) {
      last[1] = Math.max(last[1], e);
      steps.push({ values: fmt(out), active: [out.length - 1], found: [out.length - 1], note: `Merged [${s},${e}] → [${last[0]},${last[1]}]` });
    } else {
      out.push([s, e]);
      steps.push({ values: fmt(out), active: [out.length - 1], note: `No overlap, append [${s},${e}]` });
    }
  }
  return steps;
}
