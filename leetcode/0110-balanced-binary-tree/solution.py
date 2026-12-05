from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        if root is None:
            return True

        stack = [(root, False)]
        heights = []
        while stack:
            node, children_done = stack.pop()
            if not children_done:
                stack.append((node, True))
                if node.right is not None:
                    stack.append((node.right, False))
                if node.left is not None:
                    stack.append((node.left, False))
                continue

            # The right child's height is on top when both children exist.
            right_height = heights.pop() if node.right is not None else 0
            left_height = heights.pop() if node.left is not None else 0
            if abs(left_height - right_height) > 1:
                return False
            heights.append(1 + max(left_height, right_height))

        return True
