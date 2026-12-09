# 230. Kth Smallest Element in a BST

**Commonly asked at:** Amazon, Google

Given the root of a binary search tree and an integer `k`, return the `k`th smallest value (1-indexed) among all the values of the nodes in the tree.

**Example 1:**
```
Input: root = [3,1,4,null,2], k = 1
Output: 1
```

**Example 2:**
```
Input: root = [5,3,6,2,4,null,null,1], k = 3
Output: 3
```

**Constraints:**
- The number of nodes in the tree is n
- 1 <= k <= n <= 10^4
- 0 <= Node.val <= 10^4

## Approach

An in-order traversal of a BST visits values in ascending order. Python uses an explicit stack to visit the left subtree, then the node, then the right subtree. Push nodes while descending left. When you pop a node, count it by decrementing `k`. Return its value as soon as `k` reaches zero. Otherwise, continue into its right subtree.

Java and C++ use recursive in-order traversal with a visit counter and stop once they find the kth node.

**Time complexity:** O(h + k), where h is the tree height. The traversal pops k nodes, with at most h additional nodes pending on the stack. Worst case is O(n).

**Auxiliary space:** O(h) for Python's explicit stack and the Java and C++ call stacks.

## Walkthrough

Use `root = [8, 4, 12, 2, 6]` in level order and `k = 3`. Push `8`, `4`, and `2` while descending left. Pop `2` for the first visit and `4` for the second. Then push and pop `6` from the right subtree of `4`. The third visit returns `6` immediately.

## Common mistakes

- Count a node only after visiting its left subtree.
- Treat `k` as 1-indexed and return the node as soon as the remaining count reaches zero.

## Follow-ups

- *One query:* an in-order walk that stops at the k-th node.
- *Frequent inserts and deletes:* store subtree sizes in each node so a query descends in O(height).
