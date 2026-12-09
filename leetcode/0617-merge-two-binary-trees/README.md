# 617. Merge Two Binary Trees

**Commonly asked at:** Amazon, Microsoft

You're given the roots of two binary trees, `root1` and `root2`. Merge them into a new tree: where both trees have a node at the same position, sum their values into the merged node; where only one tree has a node, that node (and its whole subtree) is used as-is. Return the merged tree's root.

**Example 1:**
```
Input: root1 = [1,3,2,5], root2 = [2,1,3,null,4,null,7]
Output: [3,4,5,5,4,null,7]
Explanation: the roots (1+2=3), then position by position — 3+1=4, 2+3=5, 5's position only exists in root1 so it stays 5, 4 and 7 only exist in root2 so they stay as-is.
```

**Example 2:**
```
Input: root1 = [1], root2 = [1,2]
Output: [2,2]
```

**Constraints:**
- The number of nodes in both trees is in the range `[0, 2000]`
- `-10^4 <= Node.val <= 10^4`

## Approach

Use an explicit DFS stack of triples containing the two overlapping input nodes and their merged output node. If either root is missing, return the other root directly.

For each pair of corresponding children, attach the existing subtree directly when only one child exists. When both exist, create a child whose value is their sum, attach it to the output, and push the three nodes onto the stack. Only overlapping positions allocate new nodes. The traversal leaves both input trees intact.

**Time complexity:** O(m + 1), where m is the number of overlapping positions. Each overlapping position checks two child pairs, and attaching a shared subtree takes O(1).

**Space complexity:** O(h) for the stack, where h is the height of the overlapping portion, plus O(m) for newly allocated output nodes.

## Walkthrough

The two roots overlap at value 2 and value 3. Their left children overlap as well.

```text
tree 1      tree 2      merged
  2           3            5
 /           / \          / \
4           1   6        5   6
 \                        \
  7                        7
```

The merged root is `2 + 3 = 5` and its left child is `4 + 1 = 5`. The node 6 and the node 7 each have no counterpart at their own position, so they retain their values.

## Common mistakes

- Pair corresponding positions. Do not move a node to a different branch to find a partner.
- Preserve the nonempty subtree when the other node is missing. Returning null in that case would lose all of its descendants.

## Follow-ups

- *Reuse structure:* when one side is missing, return the other subtree directly instead of copying it.
- *Mutating the first tree* gives O(1) extra space beyond recursion if that is allowed.
