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

Read the root integer, then scan the parenthesized child expressions. Each stack entry tracks its node and whether its left child slot has been consumed. Attach the first expression to the left and the second to the right. Push a nonempty child while reading its own subtree. A closing parenthesis returns control to its parent.

An empty child expression consumes a slot without pushing a node. Tracking the slot separately lets the parser handle an explicit empty left child followed by a right child.

**Time complexity:** O(n) for n input characters.
**Space complexity:** O(h) auxiliary space for a tree of height h, excluding the output.

## Walkthrough

For `"12(-3(5))(20)"`, attach -3 to the left of 12 and 5 to the left of -3. Two close parentheses finish 5 and -3. Attach 20 to the right of 12. The level-order result is `[12,-3,20,5]`.

In `"0()(-1)"`, the empty pair consumes the left slot. The second pair attaches -1 on the right.

## Common mistakes

- Read the sign and every digit before attaching the node.
- An explicit empty pair consumes a child slot, even though that child remains absent.

## Follow-ups

- *Parse a signed number,* then a child in parentheses if present, then a second child if another parenthesis follows. The first child is always the left one.
- *Negative values:* do not mistake the sign for a delimiter.
