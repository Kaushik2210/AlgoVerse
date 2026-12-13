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

    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        java.util.Deque<State> stack = new java.util.ArrayDeque<>();
        stack.push(new State(root, 1));
        int best = 0;
        while (!stack.isEmpty()) {
            State state = stack.pop();
            TreeNode node = state.node();
            int value = state.value();
            if (node.left == null && node.right == null) best = Math.max(best, value);
            int next = value + 1;
            if (node.right != null) stack.push(new State(node.right, next));
            if (node.left != null) stack.push(new State(node.left, next));
        }
        return best;
    }
}
