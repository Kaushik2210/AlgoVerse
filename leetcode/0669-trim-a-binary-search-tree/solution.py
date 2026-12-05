from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def trimBST(self, root: Optional[TreeNode], low: int, high: int) -> Optional[TreeNode]:
        while root is not None and not low <= root.val <= high:
            root = root.right if root.val < low else root.left

        # Below the retained root, only the left boundary can violate low.
        node = root
        while node is not None and node.left is not None:
            if node.left.val < low:
                node.left = node.left.right
            else:
                node = node.left

        # Only the right boundary can violate high.
        node = root
        while node is not None and node.right is not None:
            if node.right.val > high:
                node.right = node.right.left
            else:
                node = node.right

        return root
