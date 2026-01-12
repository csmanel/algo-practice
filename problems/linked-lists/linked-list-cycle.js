/**
 * Linked List Cycle
 * Given head, the head of a linked list, determine if the linked list has a cycle in it.
 * Return true if there is a cycle, otherwise return false.
 *
 * Example 1:
 * Input: head = [3,2,0,-4], pos = 1 (cycle connects to node at index 1)
 * Output: true
 *
 * Example 2:
 * Input: head = [1,2], pos = 0 (cycle connects to node at index 0)
 * Output: true
 *
 * Example 3:
 * Input: head = [1], pos = -1 (no cycle)
 * Output: false
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function hasCycle(head) {
  // Your solution here
}

module.exports = { hasCycle, ListNode };
