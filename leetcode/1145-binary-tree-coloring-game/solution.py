from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def btreeGameWinningMove(self, root: Optional[TreeNode], n: int, x: int) -> bool:
        pending = [root] if root is not None else []
        while pending:
            current = pending.pop()
            if current.val == x:
                break
            if current.left is not None:
                pending.append(current.left)
            if current.right is not None:
                pending.append(current.right)
        else:
            return False

        def size(node: Optional[TreeNode]) -> int:
            work = [node] if node is not None else []
            total = 0
            while work:
                item = work.pop()
                total += 1
                if item.left is not None:
                    work.append(item.left)
                if item.right is not None:
                    work.append(item.right)
            return total

        left = size(current.left)
        right = size(current.right)
        return max(left, right, n - left - right - 1) > n // 2
