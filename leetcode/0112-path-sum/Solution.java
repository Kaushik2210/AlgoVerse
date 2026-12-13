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
    private record State(TreeNode node, int value) {}

    public boolean hasPathSum(TreeNode root, int targetSum) {
        if (root == null) return false;
        java.util.Deque<State> stack = new java.util.ArrayDeque<>();
        stack.push(new State(root, targetSum));
        while (!stack.isEmpty()) {
            State state = stack.pop();
            TreeNode node = state.node();
            int remaining = state.value() - node.val;
            if (node.left == null && node.right == null && remaining == 0) return true;
            if (node.right != null) stack.push(new State(node.right, remaining));
            if (node.left != null) stack.push(new State(node.left, remaining));
        }
        return false;
    }
}
