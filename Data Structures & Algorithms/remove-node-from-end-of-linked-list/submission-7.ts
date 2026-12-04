/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
        if (!head) {
            return null;
        }

        const arr: ListNode[] = [];
        let curr: ListNode | null = head;
        while (curr !== null) {
            arr.push(curr);
            curr = curr.next;
        }

        const targetIndex = arr.length - n;

        // Edge case: removing the head node (also handles 1-node lists by returning null)
        if (targetIndex === 0) {
            return head.next;
        }

        // Bypass the target node (if target is the tail, arr[targetIndex + 1] is undefined -> null)
        arr[targetIndex - 1].next = arr[targetIndex + 1] ?? null;

        return head;
    }
}
