from typing import List, Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        if root is None:
            return ''

        values: List[str] = []
        stack = [root]
        while stack:
            node = stack.pop()
            values.append(str(node.val))
            if node.right is not None:
                stack.append(node.right)
            if node.left is not None:
                stack.append(node.left)
        return ','.join(values)

    def deserialize(self, data: str) -> Optional[TreeNode]:
        if not data:
            return None

        values = map(int, data.split(','))
        root = TreeNode(next(values))
        stack = [root]
        for val in values:
            node = TreeNode(val)
            if val < stack[-1].val:
                stack[-1].left = node
            else:
                parent = stack.pop()
                while stack and val > stack[-1].val:
                    parent = stack.pop()
                parent.right = node
            stack.append(node)
        return root


# Your Codec object will be instantiated and called as such:
# ser = Codec()
# deser = Codec()
# tree = deser.deserialize(ser.serialize(root))
