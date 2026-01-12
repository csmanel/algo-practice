const { cloneGraph, Node } = require('./clone-graph');

function buildGraph(adjList) {
  if (!adjList.length) return null;
  const nodes = adjList.map((_, i) => new Node(i + 1));
  adjList.forEach((neighbors, i) => {
    nodes[i].neighbors = neighbors.map(n => nodes[n - 1]);
  });
  return nodes[0];
}

function graphToAdjList(node) {
  if (!node) return [];
  const visited = new Map();
  const result = [];

  function dfs(n) {
    if (visited.has(n.val)) return;
    visited.set(n.val, true);
    result[n.val - 1] = n.neighbors.map(neighbor => neighbor.val).sort();
    n.neighbors.forEach(neighbor => dfs(neighbor));
  }

  dfs(node);
  return result;
}

describe('Clone Graph', () => {
  test('clones a graph', () => {
    const original = buildGraph([[2, 4], [1, 3], [2, 4], [1, 3]]);
    const cloned = cloneGraph(original);
    expect(graphToAdjList(cloned)).toEqual([[2, 4], [1, 3], [2, 4], [1, 3]]);
    expect(cloned).not.toBe(original);
  });

  test('handles empty graph', () => {
    expect(cloneGraph(null)).toBeNull();
  });

  test('handles single node', () => {
    const single = new Node(1);
    const cloned = cloneGraph(single);
    expect(cloned.val).toBe(1);
    expect(cloned.neighbors).toEqual([]);
    expect(cloned).not.toBe(single);
  });
});
