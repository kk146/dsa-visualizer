export const meta = {
  id: 'fibonacci-dp', name: 'Dynamic Programming (Tabulation)', category: 'Graphs & DP',
  time: 'O(n)', space: 'O(n)', mode: 'cells',
  idea: 'Cache overlapping subproblem answers bottom-up in a DP table to avoid exponential recomputation.',
  pseudo: 'dp[0]=0, dp[1]=1\nfor i in 2..n:\n  dp[i] = dp[i-1] + dp[i-2]',
};
export function run(n = 8) {
  const dp = [0, 1];
  const steps = [{ values: [...dp], active: [0, 1], note: 'Base cases: dp[0]=0, dp[1]=1' }];
  for (let i = 2; i < n; i++) {
    dp.push(dp[i - 1] + dp[i - 2]);
    steps.push({ values: [...dp], active: [i - 2, i - 1], found: [i], note: `dp[${i}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}` });
  }
  return steps;
}
