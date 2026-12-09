# 404. Sum of Left Leaves

**Commonly asked at:** Amazon

Given the root of a binary tree, add up the values of all leaves that are a left child of their parent.

**Example 1:**
```
Input: root = [3,9,20,null,null,15,7]
Output: 24
Explanation: the left leaves are 9 and 15, which sum to 24.
```

**Example 2:**
```
Input: root = [1]
Output: 0
Explanation: the root has no children, so there are no left leaves.
```

**Constraints:**
- The number of nodes is in [1, 1000]
- -1000 <= Node.val <= 1000

## Approach

Use a depth-first stack of pairs containing a node and a flag for whether it was reached through a left edge. Start with the root and a false flag. Push right children with a false flag and left children with a true flag. Add a node's value only when its flag is true and both children are absent.

**Time complexity:** O(n). Every node is visited once.

**Space complexity:** O(h) for the DFS stack, where h is the tree height.

## Walkthrough

Track whether each node is reached through its parent's left edge.

```text
      8
     / \
    5   6
     \ / \
     3 2  4
```

Node 5 is reached by a left edge but is not a leaf. Nodes 3 and 4 are leaves reached by right edges. Only node 2 is both a leaf and a left child, so the sum is 2.

## Common mistakes

- Require both conditions: the node has no children and the edge from its parent comes from the left.
- Pass the edge direction for the next child explicitly. Being inside the root's left subtree does not make every leaf there a left leaf.

## Follow-ups

- *A leaf counts only if it is a left child;* test this from the parent.
- *A lone root* is not a left leaf.
