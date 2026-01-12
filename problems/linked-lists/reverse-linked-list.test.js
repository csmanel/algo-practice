const { reverseList, ListNode } = require('./reverse-linked-list');

function arrayToList(arr) {
  if (!arr.length) return null;
  const head = new ListNode(arr[0]);
  let current = head;
  for (let i = 1; i < arr.length; i++) {
    current.next = new ListNode(arr[i]);
    current = current.next;
  }
  return head;
}

function listToArray(head) {
  const result = [];
  while (head) {
    result.push(head.val);
    head = head.next;
  }
  return result;
}

describe('Reverse Linked List', () => {
  test('reverses a linked list', () => {
    const head = arrayToList([1, 2, 3, 4, 5]);
    const reversed = reverseList(head);
    expect(listToArray(reversed)).toEqual([5, 4, 3, 2, 1]);
  });

  test('reverses two-node list', () => {
    const head = arrayToList([1, 2]);
    const reversed = reverseList(head);
    expect(listToArray(reversed)).toEqual([2, 1]);
  });

  test('handles empty list', () => {
    expect(reverseList(null)).toBeNull();
  });
});
