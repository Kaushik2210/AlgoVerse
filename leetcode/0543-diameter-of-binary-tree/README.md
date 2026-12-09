# 543. Diameter of Binary Tree

**Commonly asked at:** Facebook, Amazon, LinkedIn

You're given the root of a binary tree. Return the diameter of the tree — the length (in number of edges) of the longest path between any two nodes. This path does not have to pass through the root.

**Example 1:**
```
Input: root = [1,2,3,4,5]
Output: 3
Explanation: The longest path is [4,2,1,3] or [5,2,1,3], with length 3 (3 edges).
```

**Example 2:**
```
Input: root = [1,2]
Output: 1
```

**Constraints:**
- The number of nodes is in the range [1, 10^4]
- -100 <= Node.val <= 100

## Approach

At each node, the longest path through it has length `left_depth + right_depth` in edges, with an empty child contributing zero. Check this candidate at every node because the longest path may lie entirely inside one subtree. The depth the node contributes to its parent is `1 + max(left_depth, right_depth)`.

Use iterative postorder traversal. On the first visit, push the node back with a marker and push its children, right before left. When the marked node is popped, take the completed child depths from a second stack, reading the right child's depth first when present. Update the best diameter and push the current node's depth for its parent.

**Time complexity:** O(n). Each node is processed a constant number of times.

**Space complexity:** O(h) for the traversal and depth stacks, where h is the tree height.

## Walkthrough

Use this tree. The numbers label nodes rather than edge weights.

```text
      1
     /
    2
   / \
  3   4
 /     \
5       6
```

Leaves 5 and 6 return a depth of 1, and nodes 3 and 4 return a depth of 2. At node 2, the two branches give a candidate diameter of `2 + 2 = 4` edges through `5 -> 3 -> 2 -> 4 -> 6`. The root's candidate is only 3 edges, so the answer remains 4.

## Common mistakes

- Update the best diameter at every node. The longest path can lie entirely below the root.
- Return only the deeper branch plus one to the parent. The parent can extend one downward branch through this child, while the sum of both branches is a candidate answer.

## Follow-ups

- *Return the actual path:* store the deepest chain and its end node per subtree, and stitch the two best chains at the winning node.
- *Same shape, different value:* Binary Tree Maximum Path Sum uses the identical bottom-up structure with node values instead of edge counts.
