import java.util.ArrayDeque;
import java.util.Deque;
import java.util.StringJoiner;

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
class Codec {
    public String serialize(TreeNode root) {
        if (root == null) return "";
        Deque<TreeNode> stack = new ArrayDeque<>();
        StringJoiner text = new StringJoiner(",");
        stack.push(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            text.add(Integer.toString(node.val));
            if (node.right != null) stack.push(node.right);
            if (node.left != null) stack.push(node.left);
        }
        return text.toString();
    }

    public TreeNode deserialize(String data) {
        if (data.isEmpty()) return null;
        String[] tokens = data.split(",");
        TreeNode root = new TreeNode(Integer.parseInt(tokens[0]));
        Deque<TreeNode> ancestors = new ArrayDeque<>();
        ancestors.push(root);
        for (int i = 1; i < tokens.length; i++) {
            TreeNode node = new TreeNode(Integer.parseInt(tokens[i]));
            TreeNode parent = ancestors.peek();
            if (node.val < parent.val) {
                parent.left = node;
            } else {
                do {
                    parent = ancestors.pop();
                } while (!ancestors.isEmpty() && node.val > ancestors.peek().val);
                parent.right = node;
            }
            ancestors.push(node);
        }
        return root;
    }
}
