/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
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
    public TreeNode sortedListToBST(ListNode head) {
        int length = 0;
        for (ListNode node = head; node != null; node = node.next) length++;
        ListNode[] cursor = {head};
        return build(cursor, length);
    }

    private TreeNode build(ListNode[] cursor, int size) {
        if (size == 0) return null;
        int leftSize = size / 2;
        TreeNode left = build(cursor, leftSize);
        TreeNode root = new TreeNode(cursor[0].val);
        cursor[0] = cursor[0].next;
        root.left = left;
        root.right = build(cursor, size - leftSize - 1);
        return root;
    }
}
