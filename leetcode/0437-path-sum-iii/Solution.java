import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;

class Solution {
    // A null node marks the point where a subtree's prefix leaves the branch.
    private record Visit(TreeNode node, long prefix) {}

    public int pathSum(TreeNode root, int targetSum) {
        if (root == null) return 0;

        Map<Long, Integer> active = new HashMap<>();
        active.put(0L, 1);
        Deque<Visit> pending = new ArrayDeque<>();
        pending.push(new Visit(root, 0));

        int count = 0;
        while (!pending.isEmpty()) {
            Visit visit = pending.pop();
            TreeNode node = visit.node();
            long prefix = visit.prefix();
            if (node == null) {
                int remaining = active.get(prefix) - 1;
                if (remaining == 0) active.remove(prefix);
                else active.put(prefix, remaining);
                continue;
            }

            prefix += node.val;
            count += active.getOrDefault(prefix - targetSum, 0);
            active.merge(prefix, 1, Integer::sum);
            pending.push(new Visit(null, prefix));
            if (node.right != null) pending.push(new Visit(node.right, prefix));
            if (node.left != null) pending.push(new Visit(node.left, prefix));
        }
        return count;
    }
}
