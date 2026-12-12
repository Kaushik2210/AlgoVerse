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
    private record Step(TreeNode node, int index) {}

    public boolean isValidSequence(TreeNode root, int[] arr) {
        if (root == null || arr.length == 0) return false;
        Deque<Step> stack = new ArrayDeque<>();
        stack.push(new Step(root, 0));
        while (!stack.isEmpty()) {
            Step step = stack.pop();
            TreeNode node = step.node();
            int index = step.index();
            if (node.val != arr[index]) continue;
            if (index == arr.length - 1) {
                if (node.left == null && node.right == null) return true;
                continue;
            }
            if (node.right != null) stack.push(new Step(node.right, index + 1));
            if (node.left != null) stack.push(new Step(node.left, index + 1));
        }
        return false;
    }
}
