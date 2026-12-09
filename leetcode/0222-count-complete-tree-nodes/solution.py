from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def countNodes(self, root: Optional[TreeNode]) -> int:
        def left_height(node: Optional[TreeNode]) -> int:
            height = 0
            while node is not None:
                height += 1
                node = node.left
            return height

        height = left_height(root)
        right_height = 0
        node = root
        while node is not None:
            right_height += 1
            node = node.right
        if height == right_height:
            return (1 << height) - 1

        total = 0
        node = root
        while node is not None:
            if left_height(node.right) == height - 1:
                total += 1 << (height - 1)
                node = node.right
            else:
                total += 1 << (height - 2)
                node = node.left
            height -= 1

        return total
