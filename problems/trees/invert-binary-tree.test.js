const { invertTree, TreeNode } = require('./invert-binary-tree');

function treeToArray(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    if (node) {
      result.push(node.val);
      queue.push(node.left);
      queue.push(node.right);
    } else {
      result.push(null);
    }
  }
  // Remove trailing nulls
  while (result[result.length - 1] === null) result.pop();
  return result;
}

describe('Invert Binary Tree', () => {
  test('inverts a binary tree', () => {
    const root = new TreeNode(4);
    root.left = new TreeNode(2);
    root.right = new TreeNode(7);
    root.left.left = new TreeNode(1);
    root.left.right = new TreeNode(3);
    root.right.left = new TreeNode(6);
    root.right.right = new TreeNode(9);

    const inverted = invertTree(root);
    expect(treeToArray(inverted)).toEqual([4, 7, 2, 9, 6, 3, 1]);
  });

  test('handles empty tree', () => {
    expect(invertTree(null)).toBeNull();
  });

  test('handles single node', () => {
    const root = new TreeNode(1);
    const inverted = invertTree(root);
    expect(treeToArray(inverted)).toEqual([1]);
  });
});
