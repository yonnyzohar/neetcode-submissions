/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */

    same:boolean = true;

    isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
        this.drill(p,q);
        return this.same;
    }

    drill(p: TreeNode | null, q: TreeNode | null):boolean
    {
        if((p !== null && q == null) || (p == null && q !== null))
        {
            this.same = false;
            return false;
        }

        if(p && q)
        {
            if(p.val !== q.val)
            {
                this.same = false;
                return false;
            }

            let left = this.drill(p.left,q.left);
            if(!left)
            {
                this.same = false;
                return false;
            }
            let right =  this.drill(p.right,q.right);
            if(!right)
            {
                this.same = false;
                return false;
            }

            return true;
        }
        return true;
    }
}
