from typing import Optional


# Definition for a binary tree node.
class Node:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def treeToDoublyList(self, root: Optional['Node']) -> Optional['Node']:
        if root is None:
            return None

        first = last = None
        stack = []
        node = root

        while node is not None or stack:
            while node is not None:
                stack.append(node)
                node = node.left

            node = stack.pop()
            if last is None:
                first = node
            else:
                last.right = node
                node.left = last
            last = node
            node = node.right

        last.right = first
        first.left = last
        return first
