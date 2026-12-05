from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def rangeSumBST(self, root: Optional[TreeNode], low: int, high: int) -> int:
        if root is None:
            return 0

        total = 0
        stack = [root]
        while stack:
            node = stack.pop()
            if low <= node.val <= high:
                total += node.val
            if node.val > low and node.left is not None:
                stack.append(node.left)
            if node.val < high and node.right is not None:
                stack.append(node.right)
        return total
