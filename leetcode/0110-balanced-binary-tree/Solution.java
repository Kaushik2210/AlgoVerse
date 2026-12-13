import java.util.ArrayDeque;
import java.util.Deque;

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
    private record Frame(TreeNode node, boolean done) {}

    public boolean isBalanced(TreeNode root) {
        if (root == null) return true;
        Deque<Frame> stack = new ArrayDeque<>();
        Deque<Integer> heights = new ArrayDeque<>();
        stack.push(new Frame(root, false));
        while (!stack.isEmpty()) {
            Frame frame = stack.pop();
            TreeNode node = frame.node();
            if (!frame.done()) {
                stack.push(new Frame(node, true));
                if (node.right != null) stack.push(new Frame(node.right, false));
                if (node.left != null) stack.push(new Frame(node.left, false));
                continue;
            }
            int right = node.right == null ? 0 : heights.pop();
            int left = node.left == null ? 0 : heights.pop();
            if (Math.abs(left - right) > 1) return false;
            heights.push(1 + Math.max(left, right));
        }
        return true;
    }
}
