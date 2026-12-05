from typing import Optional


# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        if not head or not head.next:
            return True

        def reverse(node: Optional[ListNode]) -> Optional[ListNode]:
            prev = None
            while node:
                next_node = node.next
                node.next = prev
                prev = node
                node = next_node
            return prev

        # find the middle
        slow, fast = head, head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        reversed_head = reverse(slow)

        # compare first half against reversed second half
        is_palindrome = True
        left, right = head, reversed_head
        while right:
            if left.val != right.val:
                is_palindrome = False
                break
            left = left.next
            right = right.next

        # The prefix still points to slow, which is the head again after reversal.
        reverse(reversed_head)
        return is_palindrome
