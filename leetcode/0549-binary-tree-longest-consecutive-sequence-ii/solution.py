from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def longestConsecutive(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return 0

        best = 0
        runs = {}
        stack = [(root, False)]
        while stack:
            node, children_ready = stack.pop()
            if not children_ready:
                stack.append((node, True))
                if node.right is not None:
                    stack.append((node.right, False))
                if node.left is not None:
                    stack.append((node.left, False))
                continue

            incr = decr = 1
            for child in (node.left, node.right):
                if child is None:
                    continue
                child_incr, child_decr = runs.pop(child)
                if child.val == node.val + 1:
                    incr = max(incr, 1 + child_incr)
                elif child.val == node.val - 1:
                    decr = max(decr, 1 + child_decr)

            best = max(best, incr + decr - 1)
            runs[node] = incr, decr

        return best
