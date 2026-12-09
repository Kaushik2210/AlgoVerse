from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def insertIntoMaxTree(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        added = TreeNode(val)
        if root is None or val > root.val:
            added.left = root
            return added

        parent = root
        while parent.right is not None and parent.right.val > val:
            parent = parent.right

        added.left = parent.right
        parent.right = added
        return root
