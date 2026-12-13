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
    private record Run(int up, int down) {}

    public int longestConsecutive(TreeNode root) {
        if (root == null) return 0;
        int best = 1;
        Deque<Frame> frames = new ArrayDeque<>();
        Deque<Run> values = new ArrayDeque<>();
        frames.push(new Frame(root, false));
        while (!frames.isEmpty()) {
            Frame frame = frames.pop();
            TreeNode node = frame.node();
            if (!frame.done()) {
                frames.push(new Frame(node, true));
                if (node.right != null) frames.push(new Frame(node.right, false));
                if (node.left != null) frames.push(new Frame(node.left, false));
                continue;
            }
            Run right = node.right == null ? new Run(0, 0) : values.pop();
            Run left = node.left == null ? new Run(0, 0) : values.pop();
            int up = 1, down = 1;
            if (node.left != null && node.left.val == node.val + 1) up = 1 + left.up();
            if (node.left != null && node.left.val == node.val - 1) down = 1 + left.down();
            if (node.right != null && node.right.val == node.val + 1) up = Math.max(up, 1 + right.up());
            if (node.right != null && node.right.val == node.val - 1) down = Math.max(down, 1 + right.down());
            best = Math.max(best, up + down - 1);
            values.push(new Run(up, down));
        }
        return best;
    }
}
