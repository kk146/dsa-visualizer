export const meta = {
  id: 'dijkstra', name: "Dijkstra's Shortest Path", category: 'Graphs & DP',
  time: 'O((V + E) log V)', space: 'O(V)', mode: 'graph',
  idea: 'Greedily relax edges from the closest unvisited node to compute shortest weighted paths.',
  pseudo: 'dist[start] = 0\nwhile unvisited:\n  u = min-dist node\n  relax edges (u -> v, w)',
};
export function run() {
  const graph = {
    A: [['B', 2], ['C', 5]],
    B: [['C', 1], ['D', 6]],
    C: [['D', 2], ['E', 7]],
    D: [['E', 1]],
    E: [],
  };
  const nodes = Object.keys(graph);
  const dist = Object.fromEntries(nodes.map((n) => [n, Infinity]));
  dist.A = 0;
  const done = new Set();
  const steps = [];
  while (done.size < nodes.length) {
    let u = null;
    for (const n of nodes) if (!done.has(n) && (u === null || dist[n] < dist[u])) u = n;
    done.add(u);
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
    const summary = nodes.map((n) => `${n}:${dist[n] === Infinity ? '∞' : dist[n]}`).join(' ');
    steps.push({ nodes, current: u, visited: [...done], note: `Settle ${u} · dist = { ${summary} }` });
  }
  return steps;
}
