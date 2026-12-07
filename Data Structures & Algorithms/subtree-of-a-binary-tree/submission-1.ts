class Solution {
    isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
        if (!subRoot) return true;
        if (!root) return false;

        // Check if the trees match starting at the current node
        if (this.isSameTree(root, subRoot)) {
            return true;
        }

        // Otherwise, keep searching in the left and right subtrees
        return this.isSubtree(root.left, subRoot) || this.isSubtree(root.right, subRoot);
    }

    isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
        // Both are null -> identical
        if (!p && !q) return true;
        
        // One is null or values differ -> not identical
        if (!p || !q || p.val !== q.val) return false;

        // Recursively check both children
        return this.isSameTree(p.left, q.left) && this.isSameTree(p.right, q.right);
    }
}