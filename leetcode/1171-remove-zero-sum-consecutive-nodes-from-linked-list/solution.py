from typing import Optional


# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution:
    def removeZeroSumSublists(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        nodes = {0: dummy}
        prefix = 0
        current = head

        while current is not None:
            prefix += current.val
            previous = nodes.get(prefix)
            if previous is None:
                nodes[prefix] = current
            else:
                skipped = previous.next
                removed_prefix = prefix
                while skipped is not current:
                    removed_prefix += skipped.val
                    del nodes[removed_prefix]
                    skipped = skipped.next
                previous.next = current.next
            current = current.next

        return dummy.next
