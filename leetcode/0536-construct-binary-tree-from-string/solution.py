from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def str2tree(self, s: str) -> Optional[TreeNode]:
        if not s:
            return None

        def read_node(start: int):
            end = start + int(s[start] == "-")
            while end < len(s) and s[end].isdigit():
                end += 1
            return TreeNode(int(s[start:end])), end

        root, i = read_node(0)
        # The flag records whether the left child slot was consumed.
        stack = [(root, False)]
        while i < len(s):
            if s[i] == ")":
                stack.pop()
                i += 1
                continue

            parent, left_used = stack[-1]
            i += 1
            child = None
            if s[i] == ")":
                i += 1
            else:
                child, i = read_node(i)

            if left_used:
                parent.right = child
            else:
                parent.left = child
                stack[-1] = (parent, True)

            if child is not None:
                stack.append((child, False))

        return root
