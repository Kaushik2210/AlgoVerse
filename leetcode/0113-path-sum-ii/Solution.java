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
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

class Solution {
    private record Step(TreeNode node, int remaining) {}

    public List<List<Integer>> pathSum(TreeNode root, int targetSum) {
        List<List<Integer>> result = new ArrayList<>();
        if (root == null) return result;
        List<Integer> path = new ArrayList<>();
        Deque<Step> stack = new ArrayDeque<>();
        stack.push(new Step(root, targetSum));
        while (!stack.isEmpty()) {
            Step step = stack.pop();
            TreeNode node = step.node();
            if (node == null) {
                path.remove(path.size() - 1);
                continue;
            }
            path.add(node.val);
            int remaining = step.remaining() - node.val;
            if (remaining == 0 && node.left == null && node.right == null) {
                result.add(new ArrayList<>(path));
            }
            stack.push(new Step(null, 0));
            if (node.right != null) stack.push(new Step(node.right, remaining));
            if (node.left != null) stack.push(new Step(node.left, remaining));
        }
        return result;
    }
}
