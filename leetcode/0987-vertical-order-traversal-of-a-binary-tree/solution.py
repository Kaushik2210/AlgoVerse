from typing import List, Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def verticalTraversal(self, root: Optional[TreeNode]) -> List[List[int]]:
        triples = []
        stack = [(root, 0, 0)] if root is not None else []
        while stack:
            node, row, col = stack.pop()
            triples.append((col, row, node.val))
            if node.right is not None:
                stack.append((node.right, row + 1, col + 1))
            if node.left is not None:
                stack.append((node.left, row + 1, col - 1))

        triples.sort()

        result = []
        current_col = None
        for col, _, val in triples:
            if col != current_col:
                result.append([])
                current_col = col
            result[-1].append(val)

        return result
