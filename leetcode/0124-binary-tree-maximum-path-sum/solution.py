from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def maxPathSum(self, root: Optional[TreeNode]) -> int:
        best = float("-inf")
        if root is None:
            return best

        stack = [(root, False)]
        gains = []
        while stack:
            node, children_done = stack.pop()
            if not children_done:
                stack.append((node, True))
                if node.right is not None:
                    stack.append((node.right, False))
                if node.left is not None:
                    stack.append((node.left, False))
                continue

            # Consume the right gain first when both children exist.
            right_gain = gains.pop() if node.right is not None else 0
            left_gain = gains.pop() if node.left is not None else 0
            best = max(best, node.val + left_gain + right_gain)
            gains.append(max(0, node.val + max(left_gain, right_gain)))

        return best
