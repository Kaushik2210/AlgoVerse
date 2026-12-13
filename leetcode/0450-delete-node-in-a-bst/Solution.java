/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    public TreeNode deleteNode(TreeNode root, int key) {
        TreeNode parent = null, node = root;
        while (node != null && node.val != key) {
            parent = node;
            node = key < node.val ? node.left : node.right;
        }
        if (node == null) return root;
        if (node.left != null && node.right != null) {
            TreeNode successorParent = node, successor = node.right;
            while (successor.left != null) {
                successorParent = successor;
                successor = successor.left;
            }
            node.val = successor.val;
            if (successorParent == node) node.right = successor.right;
            else successorParent.left = successor.right;
            return root;
        }
        TreeNode replacement = node.left == null ? node.right : node.left;
        if (parent == null) return replacement;
        if (parent.left == node) parent.left = replacement;
        else parent.right = replacement;
        return root;
    }
}
