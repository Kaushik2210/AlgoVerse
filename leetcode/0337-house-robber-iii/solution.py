from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def rob(self, root: Optional[TreeNode]) -> int:
        stack = [(root, False)]
        totals = []

        while stack:
            node, children_done = stack.pop()
            if node is None:
                totals.append((0, 0))
            elif not children_done:
                stack.append((node, True))
                stack.append((node.right, False))
                stack.append((node.left, False))
            else:
                right_robbed, right_skipped = totals.pop()
                left_robbed, left_skipped = totals.pop()
                robbed = node.val + left_skipped + right_skipped
                skipped = max(left_robbed, left_skipped) + max(right_robbed, right_skipped)
                totals.append((robbed, skipped))

        return max(totals.pop())
