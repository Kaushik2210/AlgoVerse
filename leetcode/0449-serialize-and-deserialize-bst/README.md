# 449. Serialize and Deserialize BST

**Commonly asked at:** Amazon, Facebook

Design an algorithm to serialize and deserialize a binary search tree. `serialize(root)` turns the tree into a string, and `deserialize(data)` turns that string back into a tree with the identical structure. The two don't have to match any particular encoding, as long as a tree serialized and then deserialized reconstructs an equivalent BST.

**Example 1:**
```
Input: root = [2,1,3]
Output: [2,1,3]
Explanation: serialize(root) followed by deserialize(...) reconstructs a BST with the same structure.
```

**Example 2:**
```
Input: root = []
Output: []
```

**Constraints:**
- The number of nodes is in the range [0, 10^4]
- 0 <= Node.val <= 10^4
- All node values are unique
- The input tree is guaranteed to be a valid BST

## Approach

Serialize with iterative preorder traversal. Visit the node and push its right child before its left child so the left subtree is visited next. Join the collected value strings once with commas. An empty tree produces an empty string, and the format has no null markers.

Deserialize by processing values in preorder. Keep a stack of nodes whose right subtrees have yet to begin. If the next value is smaller than the top node's value, attach it as that node's left child. Otherwise, pop the smaller nodes from the stack and attach the new node as the right child of the last node popped. Push the new node onto the stack.

**Time complexity:** O(n) in either direction. Each node is pushed and popped at most once, and each value is converted once.

**Space complexity:** O(h) for either traversal stack, where h is the tree height, plus O(n) for the tokens and the serialized string or reconstructed tree.

## Walkthrough

Use the BST `[8,3,12,null,5]` in level order. Preorder visits 8, 3, 5, and 12, so serialization produces `"8,3,5,12"`.

1. Start with 8 on the stack. Attach 3 as its left child and push 3.
2. Value 5 is greater than 3 and smaller than 8. Pop 3, attach 5 as its right child, and push 5.
3. Value 12 is greater than both 5 and 8. Pop both, attach 12 as the right child of 8, and push 12.

The round trip returns the tree `[8,3,12,null,5]`.

## Common mistakes

- Push the right child first during serialization so the left child is visited first.
- Attach a right child to the last node popped during deserialization. Popping only one node can place the child in the wrong subtree.

## Follow-ups

- *Preorder alone is enough:* the BST property tells you where each subtree ends, so no null markers are needed.
- *Rebuild with bounds:* consume values while they fit between the current lower and upper limits.
