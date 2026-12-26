// LeetCode supplies ListNode.
class Solution {
    public ListNode deleteDuplicates(ListNode head) {
        ListNode dummy = new ListNode(0, head);
        ListNode previous = dummy;
        while (previous.next != null) {
            ListNode current = previous.next;
            while (current.next != null && current.val == current.next.val) {
                current = current.next;
            }
            if (previous.next == current) {
                previous = current;
            } else {
                previous.next = current.next;
            }
        }
        return dummy.next;
    }
}
