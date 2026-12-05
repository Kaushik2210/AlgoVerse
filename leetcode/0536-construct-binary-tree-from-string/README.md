# 536. Construct Binary Tree from String

**Commonly asked at:** Amazon, Meta

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

You're given a string representing a binary tree, made up of a root value followed by zero, one, or two bracketed child expressions in the same recursive format: `value(left subtree)(right subtree)`. If a node has only a left child, the right parenthesis pair is omitted entirely. Values can be negative. Reconstruct and return the tree.

**Example 1:**
```
Input: s = "4(2(3)(1))(6(5))"
Output: [4,2,6,3,1,5]
Explanation: Root 4 has left child 2 (which has children 3 and 1) and right child 6 (which has left child 5, no right child).
```

**Example 2:**
```
Input: s = "-4(2(3)(1))(6(5)(7))"
Output: [-4,2,6,3,1,5,7]
```

**Constraints:**
- 0 <= s.length <= 3 * 10^4
- s consists of digits, '(', ')', and '-' only
- The number of parentheses is balanced, and the values fit within a 32-bit integer

## Approach

Scan the string from left to right and keep a stack of nodes whose subtrees are still being read. An opening parenthesis starts a child expression. Read its integer by consuming an optional minus sign followed by all its digits. The first integer becomes the root. For every later integer, attach the new node to the parent at the top of the stack. Fill the left child first, then the right child if present. Push the new node onto the stack so it becomes the parent for its own children. A closing parenthesis completes the node on top, so pop it to restore its parent.

**Time complexity:** O(n), where n is the string length. The scan examines each character a constant number of times.

**Space complexity:** O(h) auxiliary space for the stack, where h is the tree height. The returned tree uses O(m) space for m nodes.

## Walkthrough

Parse the root value 12 in `s = "12(-3(5))(20)"` and push it onto the stack.

1. The next integer is -3. Attach it to the left of 12 and push it.
2. Attach 5 to the left of -3 and push it. The next two closing parentheses pop 5 and -3, leaving 12 on top.
3. The left child of 12 is already filled, so attach 20 on the right. The final closing parenthesis pops 20.

The resulting level order is `[12,-3,20,5]`.

## Common mistakes

- Consume the optional minus sign and every digit before creating a node.
- Pop once per closing parenthesis so the next child attaches to the correct parent.
