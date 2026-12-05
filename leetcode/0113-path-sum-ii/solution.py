from typing import List, Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> List[List[int]]:
        if root is None:
            return []

        result = []
        path = []
        stack: List[tuple[Optional[TreeNode], int]] = [(root, targetSum)]

        while stack:
            node, remaining = stack.pop()
            if node is None:  # Leave the current node after visiting its children.
                path.pop()
                continue

            path.append(node.val)
            remaining -= node.val
            if node.left is None and node.right is None and remaining == 0:
                result.append(path[:])

            stack.append((None, 0))
            if node.right is not None:
                stack.append((node.right, remaining))
            if node.left is not None:
                stack.append((node.left, remaining))

        return result
