from typing import Optional


# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution:
    def mergeInBetween(self, list1: Optional[ListNode], a: int, b: int, list2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(next=list1)
        before = dummy
        for _ in range(a):
            before = before.next

        after = before.next
        for _ in range(b - a + 1):
            after = after.next

        if list2 is None:
            before.next = after
        else:
            tail = list2
            while tail.next is not None:
                tail = tail.next
            before.next = list2
            tail.next = after

        return dummy.next
