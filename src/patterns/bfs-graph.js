export const meta = {
  id: 'bfs-graph', name: 'BFS (Graph Traversal)', category: 'Graphs & DP',
  time: 'O(V + E)', space: 'O(V)', mode: 'graph',
  idea: 'Explore neighbors level-by-level using a FIFO queue — ideal for unweighted shortest paths.',
  pseudo: 'queue = [start]; visited.add(start)\nwhile queue:\n  u = queue.shift()\n  for v in adj[u]: enqueue if unvisited',
};
export function run(adj = { A: ['B', 'C'], B: ['D', 'E'], C: ['F'], D: [], E: ['F'], F: [] }, start = 'A') {
  const visited = new Set([start]);
  const q = [start];
  const order = [];
  const steps = [];
  while (q.length) {
    const u = q.shift();
    order.push(u);
    for (const v of adj[u] ?? []) {
      if (!visited.has(v)) { visited.add(v); q.push(v); }
    }
    steps.push({ nodes: Object.keys(adj), current: u, visited: [...order], note: `Visit ${u} · Queue: [${q.join(',')}] · Order: ${order.join('→')}` });
  }
  return steps;
}
