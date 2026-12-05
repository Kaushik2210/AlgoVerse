from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> int:
        if root is None:
            return 0

        prefix_counts = {0: 1}
        count = 0
        # A None node marks the end of a subtree and removes its prefix.
        stack = [(root, 0)]
        while stack:
            node, running_sum = stack.pop()
            if node is None:
                prefix_counts[running_sum] -= 1
                if prefix_counts[running_sum] == 0:
                    del prefix_counts[running_sum]
                continue

            running_sum += node.val
            count += prefix_counts.get(running_sum - targetSum, 0)
            prefix_counts[running_sum] = prefix_counts.get(running_sum, 0) + 1

            stack.append((None, running_sum))
            if node.right is not None:
                stack.append((node.right, running_sum))
            if node.left is not None:
                stack.append((node.left, running_sum))
        return count
