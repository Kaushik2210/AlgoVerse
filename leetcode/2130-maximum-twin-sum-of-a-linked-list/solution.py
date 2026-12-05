from typing import Optional


# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution:
    def pairSum(self, head: Optional[ListNode]) -> int:
        def reverse(node: Optional[ListNode]) -> Optional[ListNode]:
            prev = None
            while node:
                next_node = node.next
                node.next = prev
                prev = node
                node = next_node
            return prev

        # Find the middle with slow/fast pointers.
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        reversed_head = reverse(slow)

        # Walk the first half and the reversed second half together.
        max_sum = 0
        first = head
        second = reversed_head
        while second:
            max_sum = max(max_sum, first.val + second.val)
            first = first.next
            second = second.next

        # The first half still points to slow, which is the head again after reversal.
        reverse(reversed_head)
        return max_sum
