from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        if root is None:
            return True

        stack = [(root, float("-inf"), float("inf"))]
        while stack:
            node, low, high = stack.pop()
            if not low < node.val < high:
                return False
            if node.right is not None:
                stack.append((node.right, node.val, high))
            if node.left is not None:
                stack.append((node.left, low, node.val))

        return True
