const { maxPathSum, TreeNode } = require('./binary-tree-maximum-path-sum');

describe('Binary Tree Maximum Path Sum', () => {
  test('finds max path sum in simple tree', () => {
    const root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    expect(maxPathSum(root)).toBe(6);
  });

  test('finds max path sum with negative values', () => {
    const root = new TreeNode(-10);
    root.left = new TreeNode(9);
    root.right = new TreeNode(20);
    root.right.left = new TreeNode(15);
    root.right.right = new TreeNode(7);
    expect(maxPathSum(root)).toBe(42);
  });

  test('handles single node', () => {
    expect(maxPathSum(new TreeNode(5))).toBe(5);
  });

  test('handles all negative values', () => {
    const root = new TreeNode(-3);
    root.left = new TreeNode(-2);
    expect(maxPathSum(root)).toBe(-2);
  });
});
