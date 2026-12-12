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
    private record Frame(TreeNode node, boolean childrenDone) {}

    public int maxPathSum(TreeNode root) {
        if (root == null) return Integer.MIN_VALUE;
        int best = Integer.MIN_VALUE;
        Deque<Frame> frames = new ArrayDeque<>();
        Deque<Integer> results = new ArrayDeque<>();
        frames.push(new Frame(root, false));
        while (!frames.isEmpty()) {
            Frame frame = frames.pop();
            TreeNode node = frame.node();
            if (!frame.childrenDone()) {
                frames.push(new Frame(node, true));
                if (node.right != null) frames.push(new Frame(node.right, false));
                if (node.left != null) frames.push(new Frame(node.left, false));
                continue;
            }
            int right = node.right == null ? 0 : results.pop();
            int left = node.left == null ? 0 : results.pop();
            best = Math.max(best, node.val + left + right);
            results.push(Math.max(0, node.val + Math.max(left, right)));
        }
        return best;
    }
}
