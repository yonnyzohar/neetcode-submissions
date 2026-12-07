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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {
        let curr = root;

        this.invert(curr);

        return root;
        
    }


    invert(node: TreeNode | null):void
    {
        if(node)
        {
            
            let left = node.left;
            let right = node.right;
            node.left = right;
            node.right = left;
            this.invert(node.left);
            this.invert(node.right);
            
        }
    }
}
