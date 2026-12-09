# 508. Most Frequent Subtree Sum

**Commonly asked at:** Amazon, Microsoft, Bloomberg

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

Given the root of a binary tree, find the sum of values in every subtree (a subtree rooted at any node, including single-node subtrees). Return all sum values that occur with the highest frequency, in any order.

**Example 1:**
```
Input: root = [5,2,-3]
Output: [2,-3,4]
Explanation: Every subtree sum (2, -3, and 5+2-3=4) occurs exactly once, so all are equally frequent.
```

**Example 2:**
```
Input: root = [5,2,-5]
Output: [2]
Explanation: Subtree sums are 2, -5, and 5+2-5=2. The sum 2 occurs twice (the leaf and the whole tree), more than any other.
```

**Constraints:**
- The number of nodes in the tree is in the range [1, 10^4]
- -10^5 <= Node.val <= 10^5

## Approach

Use an iterative postorder traversal to finish both children before computing the current node's sum. The first time a node is popped, push it back with a marker and then push its children, right before left. When the marked node is popped, take the completed child sums from a second stack. If the right child exists, its sum is on top. A missing child contributes zero.

Add the node's value to its child sums and push the total for its parent to consume. Count each total in a frequency map. After traversal, find the highest frequency and return all sums with that frequency.

**Time complexity:** O(n) on average for traversal and frequency map operations.

**Space complexity:** O(h + k), where h is the tree height and k is the number of distinct subtree sums. The two stacks use O(h) and the frequency map uses O(k), giving O(n) worst-case space.

## Walkthrough

Take a root of value 5 with leaf children 2 and -5. Postorder computes both leaves before combining them with the root.

```text
subtree root    sum               count for that sum
left leaf       2                 1
right leaf      -5                1
root            5 + 2 - 5 = 2     2
```

The left leaf and the entire tree contribute separate occurrences of sum 2. The result is `[2]`.

## Common mistakes

- Record one sum per real node. A null child contributes zero to its parent but does not create a subtree to count.
- Return every sum tied for the highest frequency. Frequency determines the result, regardless of the magnitude of the sums.

## Follow-ups

- *Ties:* return every sum that reaches the maximum frequency, not just one.
- *Traversal order:* postorder, so both child sums exist before the parent sum is computed.
