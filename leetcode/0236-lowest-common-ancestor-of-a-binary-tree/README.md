# 236. Lowest Common Ancestor of a Binary Tree

**Commonly asked at:** Amazon, Meta, Microsoft, LinkedIn

You're given the root of a binary tree (not a BST — no ordering guarantee) and two nodes `p` and `q` that are guaranteed to exist in the tree. Find their lowest common ancestor: the deepest node that has both `p` and `q` as descendants (a node is allowed to be a descendant of itself).

**Example 1:**
```
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
Output: 3
Explanation: The LCA of nodes 5 and 1 is 3.
```

**Example 2:**
```
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
Output: 5
Explanation: The LCA of nodes 5 and 4 is 5, since a node can be a descendant of itself.
```

**Constraints:**
- The number of nodes is in the range [2, 10^5]
- All node values are unique
- p != q, and both exist in the tree

## Approach

Python uses an iterative DFS to record each discovered node's parent. Track nodes by identity and stop the search once both targets have parent entries. Starting at `p`, add it and all its ancestors to a set. Then climb from `q` and return the first node in that set. Starting at the targets themselves also handles the case where one target is an ancestor of the other.

**Python time complexity:** O(n) in the worst case.

**Python space complexity:** O(n) for the parent map, ancestor set, and traversal stack.

Java and C++ use a recursive search. Each subtree returns a target or the LCA it found, and a node reached from both sides is the LCA. The recursive implementations use O(n) time and O(h) call-stack space, where h is the tree height.

## Walkthrough

`p = 5`, `q = 4`, where `4` sits somewhere below `5`

```
ancestors of 5        {5, 3}
climb from 4          4 -> 2 -> 5
first shared node     5
```

## Common mistakes

- Compare nodes, not values.
- Include each target itself when checking its chain of ancestors.

## Follow-ups

- *The tree is a BST* (LeetCode 235): walk down until the values of `p` and `q` fall on different sides.
- *Nodes have parent pointers:* this becomes finding where two linked lists intersect.
