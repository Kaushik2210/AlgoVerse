from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return 0

        best = 0
        stack = [(root, False)]
        depths = []
        while stack:
            node, children_done = stack.pop()
            if not children_done:
                stack.append((node, True))
                if node.right is not None:
                    stack.append((node.right, False))
                if node.left is not None:
                    stack.append((node.left, False))
                continue

            # The right child's result, if present, was pushed last.
            right = depths.pop() if node.right is not None else 0
            left = depths.pop() if node.left is not None else 0
            best = max(best, left + right)
            depths.append(1 + max(left, right))

        return best
