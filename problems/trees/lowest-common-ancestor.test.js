const { lowestCommonAncestor, TreeNode } = require('./lowest-common-ancestor');

describe('Lowest Common Ancestor of BST', () => {
  test('finds LCA in different subtrees', () => {
    const root = new TreeNode(6);
    root.left = new TreeNode(2);
    root.right = new TreeNode(8);
    root.left.left = new TreeNode(0);
    root.left.right = new TreeNode(4);
    root.right.left = new TreeNode(7);
    root.right.right = new TreeNode(9);

    const lca = lowestCommonAncestor(root, root.left, root.right);
    expect(lca.val).toBe(6);
  });

  test('finds LCA when one is ancestor of other', () => {
    const root = new TreeNode(6);
    root.left = new TreeNode(2);
    root.right = new TreeNode(8);
    root.left.right = new TreeNode(4);

    const lca = lowestCommonAncestor(root, root.left, root.left.right);
    expect(lca.val).toBe(2);
  });

  test('handles nodes at same level', () => {
    const root = new TreeNode(2);
    root.left = new TreeNode(1);
    root.right = new TreeNode(3);

    const lca = lowestCommonAncestor(root, root.left, root.right);
    expect(lca.val).toBe(2);
  });
});
