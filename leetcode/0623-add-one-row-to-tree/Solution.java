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
    private record Level(TreeNode node, int depth) {}

    public TreeNode addOneRow(TreeNode root, int val, int depth) {
        if (depth == 1) return new TreeNode(val, root, null);
        if (root == null) return null;
        Deque<Level> stack = new ArrayDeque<>();
        stack.push(new Level(root, 1));
        while (!stack.isEmpty()) {
            Level level = stack.pop();
            TreeNode node = level.node();
            if (level.depth() == depth - 1) {
                node.left = new TreeNode(val, node.left, null);
                node.right = new TreeNode(val, null, node.right);
                continue;
            }
            if (node.right != null) stack.push(new Level(node.right, level.depth() + 1));
            if (node.left != null) stack.push(new Level(node.left, level.depth() + 1));
        }
        return root;
    }
}
