import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashMap;
import java.util.List;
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
    private record Key(int value, int left, int right) {}

    public List<TreeNode> findDuplicateSubtrees(TreeNode root) {
        List<TreeNode> result = new ArrayList<>();
        if (root == null) return result;

        Map<Key, Integer> ids = new HashMap<>();
        List<Integer> counts = new ArrayList<>();
        counts.add(0);
        Deque<Frame> stack = new ArrayDeque<>();
        Deque<Integer> subtreeIds = new ArrayDeque<>();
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

            int right = node.right == null ? 0 : subtreeIds.pop();
            int left = node.left == null ? 0 : subtreeIds.pop();
            Key key = new Key(node.val, left, right);
            Integer id = ids.get(key);
            if (id == null) {
                id = counts.size();
                ids.put(key, id);
                counts.add(0);
            }
            int count = counts.get(id) + 1;
            counts.set(id, count);
            if (count == 2) result.add(node);
            subtreeIds.push(id);
        }
        return result;
    }
}
