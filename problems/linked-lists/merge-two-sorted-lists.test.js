const { mergeTwoLists, ListNode } = require('./merge-two-sorted-lists');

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

describe('Merge Two Sorted Lists', () => {
  test('merges two sorted lists', () => {
    const list1 = arrayToList([1, 2, 4]);
    const list2 = arrayToList([1, 3, 4]);
    const merged = mergeTwoLists(list1, list2);
    expect(listToArray(merged)).toEqual([1, 1, 2, 3, 4, 4]);
  });

  test('handles empty lists', () => {
    expect(mergeTwoLists(null, null)).toBeNull();
  });

  test('merges when one list is empty', () => {
    const list1 = arrayToList([1, 2, 3]);
    const merged = mergeTwoLists(list1, null);
    expect(listToArray(merged)).toEqual([1, 2, 3]);
  });
});
