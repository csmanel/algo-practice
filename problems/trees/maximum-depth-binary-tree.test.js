const { maxDepth, TreeNode } = require('./maximum-depth-binary-tree');

describe('Maximum Depth of Binary Tree', () => {
  test('finds max depth of balanced tree', () => {
    const root = new TreeNode(3);
    root.left = new TreeNode(9);
    root.right = new TreeNode(20);
    root.right.left = new TreeNode(15);
    root.right.right = new TreeNode(7);
    expect(maxDepth(root)).toBe(3);
  });

  test('finds max depth of skewed tree', () => {
    const root = new TreeNode(1);
    root.right = new TreeNode(2);
    expect(maxDepth(root)).toBe(2);
  });

  test('handles empty tree', () => {
    expect(maxDepth(null)).toBe(0);
  });

  test('handles single node', () => {
    expect(maxDepth(new TreeNode(1))).toBe(1);
  });
});
