from typing import Optional


# LeetCode supplies ListNode.
class Solution:
    def deleteDuplicates(self, head: Optional["ListNode"]) -> Optional["ListNode"]:
        dummy = ListNode(0, head)
        previous = dummy
        while previous.next:
            current = previous.next
            while current.next and current.val == current.next.val:
                current = current.next
            if previous.next is current:
                previous = current
            else:
                previous.next = current.next
        return dummy.next
