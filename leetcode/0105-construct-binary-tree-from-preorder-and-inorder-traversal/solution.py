from typing import List, Optional


# Definition for a binary tree node.
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        if not preorder:
            return None

        root = TreeNode(preorder[0])
        stack = [root]
        inorder_pos = 0

        for preorder_pos in range(1, len(preorder)):
            child = TreeNode(preorder[preorder_pos])
            parent = stack[-1]
            if parent.val != inorder[inorder_pos]:
                parent.left = child
            else:
                # Pop nodes whose left subtrees are complete.
                while stack and stack[-1].val == inorder[inorder_pos]:
                    parent = stack.pop()
                    inorder_pos += 1
                parent.right = child
            stack.append(child)

        return root
