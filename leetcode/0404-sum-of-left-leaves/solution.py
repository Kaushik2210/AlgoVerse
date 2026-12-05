from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def sumOfLeftLeaves(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return 0

        total = 0
        stack = [(root, False)]
        while stack:
            node, is_left = stack.pop()
            if is_left and node.left is None and node.right is None:
                total += node.val

            if node.right is not None:
                stack.append((node.right, False))
            if node.left is not None:
                stack.append((node.left, True))
        return total
