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
    private static class Frame {
        final TreeNode node;
        boolean leftUsed;

        Frame(TreeNode node) {
            this.node = node;
        }
    }

    public TreeNode str2tree(String s) {
        if (s == null || s.isEmpty()) return null;
        Deque<Frame> stack = new ArrayDeque<>();
        TreeNode root = null;
        int i = 0;
        while (i < s.length()) {
            if (s.charAt(i) == ')') {
                stack.pop();
                i++;
                continue;
            }
            Frame parent = stack.peek();
            boolean right = false;
            if (s.charAt(i) == '(') {
                i++;
                right = parent.leftUsed;
                parent.leftUsed = true;
                if (s.charAt(i) == ')') {
                    i++;
                    continue;
                }
            }

            int start = i;
            if (s.charAt(i) == '-') i++;
            while (i < s.length() && s.charAt(i) >= '0' && s.charAt(i) <= '9') i++;
            TreeNode node = new TreeNode(Integer.parseInt(s.substring(start, i)));
            if (parent == null) root = node;
            else if (right) parent.node.right = node;
            else parent.node.left = node;
            stack.push(new Frame(node));
        }
        return root;
    }
}
