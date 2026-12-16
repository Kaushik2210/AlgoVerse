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
    public TreeNode constructMaximumBinaryTree(int[] nums) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        for (int value : nums) {
            TreeNode node = new TreeNode(value);
            while (!stack.isEmpty() && stack.peekLast().val < value) {
                node.left = stack.removeLast();
            }
            if (!stack.isEmpty()) stack.peekLast().right = node;
            stack.addLast(node);
        }
        return stack.peekFirst();
    }
}
