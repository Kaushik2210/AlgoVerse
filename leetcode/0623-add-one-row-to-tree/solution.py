from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def addOneRow(self, root: Optional[TreeNode], val: int, depth: int) -> Optional[TreeNode]:
        if depth == 1:
            return TreeNode(val, left=root)

        if root is None:
            return None

        stack = [(root, 1)]
        while stack:
            node, current_depth = stack.pop()
            if current_depth == depth - 1:
                node.left = TreeNode(val, left=node.left)
                node.right = TreeNode(val, right=node.right)
                continue

            if node.right is not None:
                stack.append((node.right, current_depth + 1))
            if node.left is not None:
                stack.append((node.left, current_depth + 1))

        return root
