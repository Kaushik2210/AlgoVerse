# 257. Binary Tree Paths

**Commonly asked at:** Amazon, Google

Given the root of a binary tree, return all root-to-leaf paths, in any order. Each path should be formatted as a string like `"1->2->5"`.

**Example 1:**
```
Input: root = [1,2,3,null,5]
Output: ["1->2->5","1->3"]
```

**Example 2:**
```
Input: root = [1]
Output: ["1"]
```

**Constraints:**
- The number of nodes is in the range [1, 100]
- -100 <= Node.val <= 100

## Approach

This is a straight DFS where the only thing that needs tracking is the path taken so far to reach the current node. Walk down from the root, appending each node's value to a running path. Whenever a leaf (a node with no left and no right child) is reached, that running path represents a complete root-to-leaf path — join it into the `"->"`-separated string and add it to the results.

At any non-leaf node, recurse into whichever children exist, each carrying forward the path built so far plus this node's value. Because each recursive call gets its own extended copy of the path (rather than one shared mutable list that needs popping), there's no need for explicit backtracking — the path for one branch never leaks into another.

**Time complexity:** O(n^2) in the worst case for a skewed tree — n nodes visited, and each leaf can involve rebuilding a path string of length up to n; O(n log n) for a balanced tree.

**Space complexity:** O(n^2) worst case to store all the resulting path strings (a skewed tree has one path of length n), plus O(n) recursion depth.

## Walkthrough

Use this tree. A path is saved only when the scan reaches a node with no children.

```text
     4
    / \
  -2   7
    \
     5
```

The left branch builds `"4->-2"`, then continues to `"4->-2->5"` because -2 has a child. The right branch starts from the prefix `"4"` and adds `"4->7"`. These are the two returned paths.

## Common mistakes

- Check that both children are missing before recording a path. A node with just one child is still internal.
- Keep a separate path per branch, either by passing the path string or by undoing additions to a mutable buffer when returning.

## Follow-ups

- *Backtracking:* append to one shared path and pop on return, copying only at a leaf.
- *Strings:* if you pass the prefix string down, there is no pop to undo.
