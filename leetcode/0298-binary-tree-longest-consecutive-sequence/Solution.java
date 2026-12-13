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
    private record Step(TreeNode node, int length) {}

    public int longestConsecutive(TreeNode root) {
        if (root == null) return 0;
        Deque<Step> stack = new ArrayDeque<>();
        stack.push(new Step(root, 1));
        int best = 1;
        while (!stack.isEmpty()) {
            Step step = stack.pop();
            TreeNode node = step.node();
            best = Math.max(best, step.length());
            if (node.right != null) stack.push(nextStep(step, node.right));
            if (node.left != null) stack.push(nextStep(step, node.left));
        }
        return best;
    }

    private Step nextStep(Step parent, TreeNode child) {
        int length = child.val == (long) parent.node().val + 1 ? parent.length() + 1 : 1;
        return new Step(child, length);
    }
}
