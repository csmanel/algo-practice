const validTree = require('./graph-valid-tree');

describe('Graph Valid Tree', () => {
  test('returns true for valid tree', () => {
    expect(validTree(5, [[0, 1], [0, 2], [0, 3], [1, 4]])).toBe(true);
  });

  test('returns false when graph has cycle', () => {
    expect(validTree(5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]])).toBe(false);
  });

  test('returns false when graph is disconnected', () => {
    expect(validTree(4, [[0, 1], [2, 3]])).toBe(false);
  });

  test('handles single node', () => {
    expect(validTree(1, [])).toBe(true);
  });
});
