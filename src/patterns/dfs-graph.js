export const meta = {
  id: 'dfs-graph', name: 'DFS (Graph Traversal)', category: 'Graphs & DP',
  time: 'O(V + E)', space: 'O(V)', mode: 'graph',
  idea: 'Go as deep as possible down each branch using recursion or a stack before backtracking.',
  pseudo: 'dfs(u):\n  visited.add(u)\n  for v in adj[u]: if not visited: dfs(v)',
};
export function run(adj = { A: ['B', 'C'], B: ['D', 'E'], C: ['F'], D: [], E: ['F'], F: [] }, start = 'A') {
  const visited = new Set();
  const order = [];
  const steps = [];
  function dfs(u) {
    visited.add(u);
    order.push(u);
    steps.push({ nodes: Object.keys(adj), current: u, visited: [...order], note: `Dive into ${u} · Order: ${order.join('→')}` });
    for (const v of adj[u] ?? []) if (!visited.has(v)) dfs(v);
  }
  dfs(start);
  return steps;
}
