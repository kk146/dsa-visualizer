export const meta = {
  id: 'binary-search', name: 'Binary Search', category: 'Array Patterns',
  time: 'O(log n)', space: 'O(1)', mode: 'bars',
  idea: 'Halve the remaining sorted search interval every step by comparing the midpoint to target.',
  pseudo: 'while lo <= hi:\n  mid = floor((lo+hi)/2)\n  if a[mid] == t: return mid\n  a[mid] < t ? lo=mid+1 : hi=mid-1',
};
export function run(a = [4, 9, 15, 22, 31, 42, 57, 68, 84], target = 42) {
  const steps = [];
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (a[mid] === target) {
      steps.push({ values: a, active: [mid], found: [mid], lo, hi, note: `Found ${target} at index ${mid}!` });
      return steps;
    }
    steps.push({ values: a, active: [mid], lo, hi, note: `Check mid=${mid} (${a[mid]}) — search ${a[mid] < target ? 'right' : 'left'}` });
    if (a[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  steps.push({ values: a, active: [], note: 'Not found' });
  return steps;
}
