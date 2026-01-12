const { removeNthFromEnd, ListNode } = require('./remove-nth-node-from-end');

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

describe('Remove Nth Node From End', () => {
  test('removes nth node from end', () => {
    const head = arrayToList([1, 2, 3, 4, 5]);
    const result = removeNthFromEnd(head, 2);
    expect(listToArray(result)).toEqual([1, 2, 3, 5]);
  });

  test('removes only node', () => {
    const head = arrayToList([1]);
    const result = removeNthFromEnd(head, 1);
    expect(result).toBeNull();
  });

  test('removes last node', () => {
    const head = arrayToList([1, 2]);
    const result = removeNthFromEnd(head, 1);
    expect(listToArray(result)).toEqual([1]);
  });
});
