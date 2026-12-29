export const meta = {
  id: 'fast-slow-pointers', name: 'Fast & Slow Pointers', category: 'Array Patterns',
  time: 'O(n)', space: 'O(1)', mode: 'cells',
  idea: "Floyd's tortoise-and-hare moves slow by 1 and fast by 2 to detect cycles or find list midpoints.",
  pseudo: 'slow = next(slow); fast = next(next(fast))\nif slow == fast: cycle detected!',
};
export function run(nodes = [10, 20, 30, 40, 50, 60], cycleTo = 2) {
  const next = (i) => (i + 1 < nodes.length ? i + 1 : cycleTo);
  const steps = [];
  let slow = 0, fast = 0;
  for (let step = 1; step <= 10; step++) {
    slow = next(slow);
    fast = next(next(fast));
    const met = slow === fast;
    steps.push({ values: nodes, active: [slow, fast], found: met ? [slow] : [], note: met ? `Cycle detected at node ${nodes[slow]} (step ${step})!` : `slow=${nodes[slow]}, fast=${nodes[fast]}` });
    if (met) break;
  }
  return steps;
}
