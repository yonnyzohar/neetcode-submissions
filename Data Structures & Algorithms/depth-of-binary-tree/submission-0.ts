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
     * @param {TreeNode} root
     * @return {number}
     */
    myNum:number = 0;

    maxDepth(root: TreeNode | null): number {
        if(!root)
        {
            return 0;
        }
        this.drill(root, 1);

        return this.myNum;
    }

    drill(node: TreeNode | null, depth:number):void
    {
        this.myNum = Math.max(this.myNum, depth)
        if(node)
        {
            if(node.left)
            {
                this.drill(node.left, depth+1);
            }
            if(node.right)
            {
                this.drill(node.right, depth+1);
            }
        }
        
    }
}
