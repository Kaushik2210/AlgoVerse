from typing import Optional


# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution:
    def reverseEvenLengthGroups(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if head is None:
            return None

        previous = head
        width = 2
        while previous.next is not None:
            first = last = previous.next
            count = 1
            while count < width and last.next is not None:
                last = last.next
                count += 1

            if count % 2:
                previous = last
            else:
                after = last.next
                current = first
                for _ in range(count):
                    following = current.next
                    current.next = after
                    after, current = current, following
                previous.next = after
                previous = first

            width += 1

        return head
