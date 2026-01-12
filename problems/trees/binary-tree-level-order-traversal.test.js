const { levelOrder, TreeNode } = require('./binary-tree-level-order-traversal');

describe('Binary Tree Level Order Traversal', () => {
  test('returns level order traversal', () => {
    const root = new TreeNode(3);
    root.left = new TreeNode(9);
    root.right = new TreeNode(20);
    root.right.left = new TreeNode(15);
    root.right.right = new TreeNode(7);
    expect(levelOrder(root)).toEqual([[3], [9, 20], [15, 7]]);
  });

  test('handles single node', () => {
    expect(levelOrder(new TreeNode(1))).toEqual([[1]]);
  });

  test('handles empty tree', () => {
    expect(levelOrder(null)).toEqual([]);
  });

  test('handles skewed tree', () => {
    const root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.left.left = new TreeNode(3);
    expect(levelOrder(root)).toEqual([[1], [2], [3]]);
  });
});
