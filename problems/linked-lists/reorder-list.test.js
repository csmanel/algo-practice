const { reorderList, ListNode } = require('./reorder-list');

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

describe('Reorder List', () => {
  test('reorders even-length list', () => {
    const head = arrayToList([1, 2, 3, 4]);
    reorderList(head);
    expect(listToArray(head)).toEqual([1, 4, 2, 3]);
  });

  test('reorders odd-length list', () => {
    const head = arrayToList([1, 2, 3, 4, 5]);
    reorderList(head);
    expect(listToArray(head)).toEqual([1, 5, 2, 4, 3]);
  });

  test('handles two-node list', () => {
    const head = arrayToList([1, 2]);
    reorderList(head);
    expect(listToArray(head)).toEqual([1, 2]);
  });
});
