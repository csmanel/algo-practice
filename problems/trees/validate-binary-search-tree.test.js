const { isValidBST, TreeNode } = require('./validate-binary-search-tree');

describe('Validate Binary Search Tree', () => {
  test('returns true for valid BST', () => {
    const root = new TreeNode(2);
    root.left = new TreeNode(1);
    root.right = new TreeNode(3);
    expect(isValidBST(root)).toBe(true);
  });

  test('returns false for invalid BST', () => {
    const root = new TreeNode(5);
    root.left = new TreeNode(1);
    root.right = new TreeNode(4);
    root.right.left = new TreeNode(3);
    root.right.right = new TreeNode(6);
    expect(isValidBST(root)).toBe(false);
  });

  test('handles empty tree', () => {
    expect(isValidBST(null)).toBe(true);
  });

  test('handles single node', () => {
    expect(isValidBST(new TreeNode(1))).toBe(true);
  });
});
