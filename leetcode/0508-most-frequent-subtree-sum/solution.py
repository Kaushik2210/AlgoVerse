from typing import List, Optional
from collections import defaultdict


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def findFrequentTreeSum(self, root: Optional[TreeNode]) -> List[int]:
        if root is None:
            return []

        counts = defaultdict(int)
        stack = [(root, False)]
        subtree_sums = []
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
            right_sum = subtree_sums.pop() if node.right is not None else 0
            left_sum = subtree_sums.pop() if node.left is not None else 0
            total = node.val + left_sum + right_sum
            counts[total] += 1
            subtree_sums.append(total)

        max_freq = max(counts.values())
        return [s for s, freq in counts.items() if freq == max_freq]
