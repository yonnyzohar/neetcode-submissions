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
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode | null {
        let prev: ListNode | null = null;
        let curr: ListNode | null = head;

        while (curr !== null) {
            const nextTemp: ListNode | null = curr.next; // 1. Save the rest of the list
            curr.next = prev;                            // 2. Flip the pointer backward
            prev = curr;                                 // 3. Advance prev
            curr = nextTemp;                             // 4. Advance curr
        }

        return prev;
    }
}
