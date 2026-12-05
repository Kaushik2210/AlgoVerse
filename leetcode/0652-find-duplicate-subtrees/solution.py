from typing import List, Optional
from collections import defaultdict


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def findDuplicateSubtrees(self, root: Optional[TreeNode]) -> List[Optional[TreeNode]]:
        if root is None:
            return []

        id_by_key = {}
        subtree_ids = {}
        counts = defaultdict(int)
        result = []
        stack = [(root, False)]
        while stack:
            node, children_ready = stack.pop()
            if not children_ready:
                stack.append((node, True))
                if node.right is not None:
                    stack.append((node.right, False))
                if node.left is not None:
                    stack.append((node.left, False))
                continue

            left_id = subtree_ids.pop(node.left, 0)
            right_id = subtree_ids.pop(node.right, 0)
            key = (node.val, left_id, right_id)
            subtree_id = id_by_key.setdefault(key, len(id_by_key) + 1)
            subtree_ids[node] = subtree_id
            counts[subtree_id] += 1
            if counts[subtree_id] == 2:
                result.append(node)

        return result
