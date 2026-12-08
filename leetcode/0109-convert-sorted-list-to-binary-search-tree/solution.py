from typing import Optional


# Definition for singly-linked list.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def sortedListToBST(self, head: Optional[ListNode]) -> Optional[TreeNode]:
        count = 0
        cursor = head
        while cursor is not None:
            count += 1
            cursor = cursor.next

        cursor = head

        def build(size: int) -> Optional[TreeNode]:
            nonlocal cursor
            if size == 0:
                return None
            left_size = size // 2
            left = build(left_size)
            root = TreeNode(cursor.val, left)
            cursor = cursor.next
            root.right = build(size - left_size - 1)
            return root

        return build(count)
