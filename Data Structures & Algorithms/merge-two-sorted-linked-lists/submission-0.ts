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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {

        let list1Curr = list1;
        let list2Cur = list2;

        let mergedListNode:ListNode | null = null;
        let head:ListNode | null = null;

        while(list1Curr || list2Cur)
        {
            if(list1Curr && list2Cur)
            {
                let mln = new ListNode(list1Curr.val < list2Cur.val ? list1Curr.val : list2Cur.val );

                if(mergedListNode)
                {
                    mergedListNode.next = mln;
                }
                else{
                    head = mln;
                }
                mergedListNode = mln;

                if(list1Curr.val === mln.val)
                {
                    list1Curr = list1Curr.next;
                }
                else{
                    list2Cur = list2Cur.next;
                }
            }
            else{
                
                if(!list1Curr && !list2Cur)
                {
                    break;
                }
                else
                {
                    let curr = null;
                    if(list1Curr)
                    {
                        curr = list1Curr;
                    }
                    else
                    {
                        curr = list2Cur;
                    }
                    if(mergedListNode)
                    {
                        mergedListNode.next = curr;
                    }
                    else{
                        mergedListNode = curr;
                        head = curr;
                    }
                    
                    break;
                }
            }
        }

        return head;

    }
}
