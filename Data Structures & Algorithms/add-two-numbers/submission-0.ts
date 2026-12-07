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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode {
        let carryOver:number = 0;
        let curr1 = l1;
        let curr2 = l2;

        let prev:ListNode | null = null;
        let head:ListNode | null = null;
        while(curr1 || curr2)
        {
            let val1 = 0;
            if(curr1)
            {
                val1 = curr1.val;
            }
            let val2 = 0;
            if(curr2)
            {
                val2 = curr2.val;
            }

            let val = (val1 + val2 + carryOver);

            if(val > 9)
            {
                let str:string= val.toString();
                val = parseInt(str[1]);
                carryOver = parseInt(str[0]);
            }
            else{
                carryOver = 0;
            }

            let curr:ListNode = new ListNode(val);
            if(!head)
            {
                head = curr;
            }
            else
            {
                prev.next = curr;
            }
            prev = curr;

            if(curr1)curr1 = curr1.next;
            if(curr2)curr2 = curr2.next;
        }

        if(carryOver)
        {
            let curr:ListNode = new ListNode(carryOver);
            prev.next = curr;
        }

        return head;
    }
}
