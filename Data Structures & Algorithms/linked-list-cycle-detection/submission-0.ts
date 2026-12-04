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
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        let map:Map<ListNode, number> = new Map();
        let counter:number = 0;
        let curr = head;
        while(curr)
        {
            let existing = map.get(curr);
            if(existing)
            {
                return true;
            }
            map.set(curr, counter);
            counter++;
            curr = curr.next;
        }
        return false;

    }
}
