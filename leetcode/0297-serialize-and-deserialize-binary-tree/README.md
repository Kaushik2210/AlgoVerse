# 297. Serialize and Deserialize Binary Tree

**Commonly asked at:** Amazon, Google, Meta, Microsoft

Design an algorithm to serialize a binary tree to a single string, and deserialize that string back into the original tree structure. There's no constraint on the specific format, as long as a tree serialized by your algorithm can be deserialized back to the same tree by your algorithm.

**Example 1:**
```
Input: root = [1,2,3,null,null,4,5]
Output: [1,2,3,null,null,4,5]
Explanation: the tree round-trips through serialize/deserialize back to an identical structure
```

**Example 2:**
```
Input: root = []
Output: []
```

**Constraints:**
- The number of nodes in the tree is in the range [0, 10^4]
- -1000 <= Node.val <= 1000

## Approach

Python encodes the tree in preorder (root, left, right), separating tokens with commas and writing `#` for each missing child. An empty tree is `#`. The format has no trailing comma, and existing Python strings decode with the same rules.

**Serialize.** Start with the root on a stack. Pop a position and write its value or `#`. For a real node, push its right child and then its left child so the left subtree is written first.

**Deserialize.** Read the root token, then use a stack of pending child slots. For each slot, consume the next token. A `#` leaves the slot empty. A value creates a child and adds its right and left slots in that order, so decoding follows the same preorder as encoding.

**Time complexity:** O(n) for each operation.

**Space complexity:** O(n) for the serialized tokens, including an O(h) traversal stack, where h is the tree height. Deserialization also builds an O(n) result tree.

Java and C++ also use explicit stacks. Their encoders retain the trailing comma used by earlier versions, and their decoders accept the same tree with or without that separator.

## Walkthrough

`[1,2,3,null,null,4,5]`

```
preorder with '#' for empty:  1,2,#,#,3,4,#,#,5,#,#
```

Decoding reads the tokens in the same order and fills the next pending child slot.

## Common mistakes

- Without the `#` markers, preorder alone cannot recover the shape.
- Keep the separator: values can be negative or have several digits.

## Follow-ups

- *The tree is a BST* (LeetCode 449): preorder values alone are enough, because the bounds recover the shape.
