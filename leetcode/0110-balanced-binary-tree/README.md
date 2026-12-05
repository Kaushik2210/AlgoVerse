# 110. Balanced Binary Tree

**Commonly asked at:** Amazon, Microsoft, Meta

Given a binary tree, determine if it is height-balanced. A binary tree is height-balanced if, for every node in the tree, the heights of its left and right subtrees differ by no more than 1.

**Example 1:**
```
Input: root = [3,9,20,null,null,15,7]
Output: true
```

**Example 2:**
```
Input: root = [1,2,2,3,3,null,null,4,4]
Output: false
```

**Example 3:**
```
Input: root = []
Output: true
```

**Constraints:**
- The number of nodes in the tree is in the range [0, 5000]
- -10^4 <= Node.val <= 10^4

## Approach

Compute subtree heights and check balance in one bottom-up pass. An empty subtree has height zero. At each node, reject a height difference greater than 1. Otherwise, its height is 1 plus the larger child height.

Python uses a postorder work stack. On the first visit, schedule the node for a second visit after its children. On the second visit, pop the child heights from a separate stack, using zero for a missing child. Return false immediately on an imbalance. Otherwise, push the current node's height for its parent. Each stored height is consumed by its parent.

Java and C++ use a recursive postorder helper with a `-1` sentinel to propagate an imbalance, as shown in the walkthrough.

**Time complexity:** O(n) worst case, with constant work per node.

**Auxiliary space:** O(h), where h is the tree height. Python's stacks hold pending work and child heights along the active traversal path. Java and C++ use the call stack.

## Walkthrough

```
leaves return 1
a node returns 1 + the taller child
a gap above 1 returns -1, which passes straight up
```

## Common mistakes

- Checking heights separately at every node costs O(n^2) on skewed trees.
- Every node must be balanced, not only the root.

## Follow-ups

- *Make a BST balanced* (LeetCode 1382): take the inorder list and build from the middle.
