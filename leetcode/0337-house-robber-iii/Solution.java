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
    private record Totals(int robbed, int skipped) {
        int best() { return Math.max(robbed, skipped); }
    }

    public int rob(TreeNode root) {
        Deque<Frame> frames = new ArrayDeque<>();
        Deque<Totals> totals = new ArrayDeque<>();
        Totals empty = new Totals(0, 0);
        frames.push(new Frame(root, false));
        while (!frames.isEmpty()) {
            Frame frame = frames.pop();
            TreeNode node = frame.node();
            if (node == null) {
                totals.push(empty);
            } else if (!frame.childrenDone()) {
                frames.push(new Frame(node, true));
                frames.push(new Frame(node.right, false));
                frames.push(new Frame(node.left, false));
            } else {
                Totals right = totals.pop(), left = totals.pop();
                totals.push(new Totals(node.val + left.skipped() + right.skipped(),
                                       left.best() + right.best()));
            }
        }
        return totals.pop().best();
    }
}
