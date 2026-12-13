import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;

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

    public int[] findFrequentTreeSum(TreeNode root) {
        if (root == null) return new int[0];
        Map<Integer, Integer> counts = new HashMap<>();
        int maxFrequency = 0;
        Deque<Frame> frames = new ArrayDeque<>();
        Deque<Integer> values = new ArrayDeque<>();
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
            int right = node.right == null ? 0 : values.pop();
            int left = node.left == null ? 0 : values.pop();
            int sum = node.val + left + right;
            maxFrequency = Math.max(maxFrequency, counts.merge(sum, 1, Integer::sum));
            values.push(sum);
        }
        int[] result = new int[counts.size()];
        int size = 0;
        for (var entry : counts.entrySet()) {
            if (entry.getValue() == maxFrequency) result[size++] = entry.getKey();
        }
        return java.util.Arrays.copyOf(result, size);
    }
}
