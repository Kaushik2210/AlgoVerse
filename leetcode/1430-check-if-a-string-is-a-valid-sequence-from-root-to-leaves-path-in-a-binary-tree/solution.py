from typing import List, Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def isValidSequence(self, root: Optional[TreeNode], arr: List[int]) -> bool:
        if root is None or not arr:
            return False

        last = len(arr) - 1
        stack = [(root, 0)]
        while stack:
            node, i = stack.pop()
            if node.val != arr[i]:
                continue
            if i == last:
                if node.left is None and node.right is None:
                    return True
                continue
            if node.right is not None:
                stack.append((node.right, i + 1))
            if node.left is not None:
                stack.append((node.left, i + 1))
        return False
