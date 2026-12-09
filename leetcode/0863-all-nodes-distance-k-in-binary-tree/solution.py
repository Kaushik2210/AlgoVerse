from typing import List, Optional
from collections import deque


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def distanceK(self, root: TreeNode, target: TreeNode, k: int) -> List[int]:
        if k == 0:
            return [target.val]

        parent = {root: None}
        pending = [root]
        while pending:
            node = pending.pop()
            if node is target:
                break
            for child in (node.left, node.right):
                if child is not None:
                    parent[child] = node
                    pending.append(child)

        frontier = deque([(target, None)])
        for _ in range(k):
            for _ in range(len(frontier)):
                node, previous = frontier.popleft()
                for neighbor in (node.left, node.right, parent.get(node)):
                    if neighbor is not None and neighbor is not previous:
                        frontier.append((neighbor, node))
            if not frontier:
                return []

        return [node.val for node, _ in frontier]
