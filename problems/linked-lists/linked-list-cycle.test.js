const { hasCycle, ListNode } = require('./linked-list-cycle');

function createCycleList(arr, pos) {
  if (!arr.length) return null;
  const head = new ListNode(arr[0]);
  let current = head;
  let cycleNode = pos === 0 ? head : null;

  for (let i = 1; i < arr.length; i++) {
    current.next = new ListNode(arr[i]);
    current = current.next;
    if (i === pos) cycleNode = current;
  }

  if (pos >= 0) {
    current.next = cycleNode;
  }

  return head;
}

describe('Linked List Cycle', () => {
  test('detects cycle when present', () => {
    const head = createCycleList([3, 2, 0, -4], 1);
    expect(hasCycle(head)).toBe(true);
  });

  test('detects cycle at head', () => {
    const head = createCycleList([1, 2], 0);
    expect(hasCycle(head)).toBe(true);
  });

  test('returns false when no cycle', () => {
    const head = createCycleList([1], -1);
    expect(hasCycle(head)).toBe(false);
  });

  test('handles empty list', () => {
    expect(hasCycle(null)).toBe(false);
  });
});
