import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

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
    private record Slot(TreeNode parent, boolean right) {}

    public String serialize(TreeNode root) {
        StringBuilder out = new StringBuilder();
        List<TreeNode> stack = new ArrayList<>();
        stack.add(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.remove(stack.size() - 1);
            if (node == null) {
                out.append("#,");
            } else {
                out.append(node.val).append(',');
                stack.add(node.right);
                stack.add(node.left);
            }
        }
        return out.toString();
    }

    public TreeNode deserialize(String data) {
        String[] tokens = data.split(",");
        if (tokens[0].equals("#")) return null;
        TreeNode root = new TreeNode(Integer.parseInt(tokens[0]));
        Deque<Slot> slots = new ArrayDeque<>();
        slots.push(new Slot(root, true));
        slots.push(new Slot(root, false));

        for (int i = 1; !slots.isEmpty(); i++) {
            Slot slot = slots.pop();
            if (tokens[i].equals("#")) continue;
            TreeNode child = new TreeNode(Integer.parseInt(tokens[i]));
            if (slot.right()) slot.parent().right = child;
            else slot.parent().left = child;
            slots.push(new Slot(child, true));
            slots.push(new Slot(child, false));
        }
        return root;
    }
}
// Your Codec object will be instantiated and called as such:
// Codec ser = new Codec();
// Codec deser = new Codec();
// TreeNode ans = deser.deserialize(ser.serialize(root));
