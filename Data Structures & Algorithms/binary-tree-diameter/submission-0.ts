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
    maxNum:number = 0;

    diameterOfBinaryTree(root: TreeNode | null): number {
        if(!root)
        {
            return 0;
        }
        this.drill(root);

        return this.maxNum;
    }

    drill(node: TreeNode | null):number
    {
        
        if(node)
        {
            let left = 0;
            let right = 0;

            if(node.left)
            {
                left = this.drill(node.left);
            }
            if(node.right)
            {
                right = this.drill(node.right);
            }

            this.maxNum = Math.max(this.maxNum,  left + right)

            return Math.max(left, right) + 1;

        }

        return 0;
        
    }
}