/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode(int x) { val = x; }
 * }
 */
class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null) return null;
        java.util.Map<TreeNode, TreeNode> parent = new java.util.IdentityHashMap<>();
        java.util.Deque<TreeNode> nodes = new java.util.ArrayDeque<>();
        parent.put(root, null);
        nodes.push(root);
        while (!nodes.isEmpty() && (!parent.containsKey(p) || !parent.containsKey(q))) {
            TreeNode node = nodes.pop();
            if (node.right != null) {
                parent.put(node.right, node);
                nodes.push(node.right);
            }
            if (node.left != null) {
                parent.put(node.left, node);
                nodes.push(node.left);
            }
        }

        if (!parent.containsKey(p)) return parent.containsKey(q) ? q : null;
        if (!parent.containsKey(q)) return p;

        java.util.Set<TreeNode> ancestors =
                java.util.Collections.newSetFromMap(new java.util.IdentityHashMap<>());
        for (TreeNode node = p; node != null; node = parent.get(node)) ancestors.add(node);
        for (TreeNode node = q; node != null; node = parent.get(node)) {
            if (ancestors.contains(node)) return node;
        }
        return null;
    }
}
