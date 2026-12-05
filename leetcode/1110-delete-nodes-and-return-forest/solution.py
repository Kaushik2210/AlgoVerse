from typing import List, Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def delNodes(self, root: Optional[TreeNode], to_delete: List[int]) -> List[TreeNode]:
        if root is None:
            return []

        deleted_values = set(to_delete)
        forest = []
        stack = [(root, True)]
        while stack:
            node, is_root = stack.pop()
            deleted = node.val in deleted_values
            if is_root and not deleted:
                forest.append(node)

            if node.right is not None:
                stack.append((node.right, deleted))
                if node.right.val in deleted_values:
                    node.right = None
            if node.left is not None:
                stack.append((node.left, deleted))
                if node.left.val in deleted_values:
                    node.left = None

        return forest
