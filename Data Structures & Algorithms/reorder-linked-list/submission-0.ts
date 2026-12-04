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
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        
        let curr = head;
        let arr = [];
        while(curr)
        {
            arr.push(curr);
            curr = curr.next;
        }
        curr = null;

        let map:Map<ListNode, boolean> = new Map();
        for(let i = 0; i < arr.length; i++)
        {
            let e = map.get(arr[i]);
            if(e)
            {
                break;
            }
            map.set(arr[i], true);
            if(curr)
            {
                curr.next = arr[i];
            }
            curr = arr[i];
            curr.next = arr[arr.length-1-i];
            map.set(curr.next, true);
            curr = curr.next;
        }

        if (curr) {
            curr.next = null;
        }
    }
}

