# Definition for a binary tree node.
class TreeNode:
    def __init__(self, x):
        self.val = x
        self.left = None
        self.right = None


class Solution:
    def lowestCommonAncestor(
        self, root: "TreeNode", p: "TreeNode", q: "TreeNode"
    ) -> "TreeNode":
        if root is None or root is p or root is q:
            return root

        parents = {id(root): None}
        stack = [root]
        while stack and (id(p) not in parents or id(q) not in parents):
            node = stack.pop()
            for child in (node.left, node.right):
                if child is not None:
                    parents[id(child)] = node
                    stack.append(child)

        if id(p) not in parents:
            return q if id(q) in parents else None
        if id(q) not in parents:
            return p

        ancestors = set()
        node = p
        while node is not None:
            ancestors.add(id(node))
            node = parents[id(node)]

        node = q
        while id(node) not in ancestors:
            node = parents[id(node)]
        return node
