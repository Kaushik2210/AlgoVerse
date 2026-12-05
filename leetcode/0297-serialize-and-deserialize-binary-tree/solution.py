from typing import Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        tokens = []
        stack = [root]
        while stack:
            node = stack.pop()
            if node is None:
                tokens.append('#')
            else:
                tokens.append(str(node.val))
                stack.extend((node.right, node.left))
        return ','.join(tokens)

    def deserialize(self, data: str) -> Optional[TreeNode]:
        tokens = iter(data.split(','))
        value = next(tokens)
        if value == '#':
            return None

        root = TreeNode(int(value))
        # Push the right slot first so the left subtree consumes its tokens first.
        stack = [(root, 'right'), (root, 'left')]
        while stack:
            parent, side = stack.pop()
            value = next(tokens)
            if value != '#':
                child = TreeNode(int(value))
                setattr(parent, side, child)
                stack.extend(((child, 'right'), (child, 'left')))
        return root


# Your Codec object will be instantiated and called as such:
# ser = Codec()
# deser = Codec()
# ans = deser.deserialize(ser.serialize(root))
