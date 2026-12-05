from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def mergeTrees(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> Optional[TreeNode]:
        if root1 is None:
            return root2
        if root2 is None:
            return root1

        merged = TreeNode(root1.val + root2.val)
        stack = [(root1, root2, merged)]
        while stack:
            first, second, target = stack.pop()
            for side in ("left", "right"):
                child1 = getattr(first, side)
                child2 = getattr(second, side)
                if child1 is None:
                    child = child2
                elif child2 is None:
                    child = child1
                else:
                    child = TreeNode(child1.val + child2.val)
                    stack.append((child1, child2, child))
                setattr(target, side, child)

        return merged
