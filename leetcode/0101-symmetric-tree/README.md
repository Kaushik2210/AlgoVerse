# 101. Symmetric Tree

**Commonly asked at:** Amazon, Bloomberg

Given the root of a binary tree, check whether it is a mirror of itself around its center (i.e., whether the left and right subtrees are mirror images of each other).

**Example 1:**
```
Input: root = [1,2,2,3,4,4,3]
Output: true
```

**Example 2:**
```
Input: root = [1,2,2,null,3,null,3]
Output: false
```

**Constraints:**
- The number of nodes in the tree is in the range [1, 1000]
- -100 <= Node.val <= 100

## Approach

Use a stack of mirrored pairs. Begin with the root's left and right child. Two absent nodes agree. Exactly one absent node or unequal values means the tree is asymmetric. When both exist and match, schedule their outer children as one pair and their inner children as the other.

**Time complexity:** O(n) for n nodes.
**Space complexity:** O(h) for the explicit depth-first stack, where h is tree height.

## Walkthrough

In this tree, both nodes valued 2 have a single child of value 3.

```text
       1
      / \
     2   2
    /     \
   3       3
```

The two 2s match, and the outer children `left.left` and `right.right` both contain 3. The inner children are both empty, so the tree is symmetric. Moving the right-hand 3 to the left of its parent would break the mirror even though the two levels still contain the same values.

## Common mistakes

- Pair opposite sides of the two subtrees. Comparing left with left checks whether the subtrees are identical rather than mirrored.
- Reject a pair with just one null node. Matching values without matching shape are insufficient.

## Follow-ups

- *Iterative form:* push pairs of nodes to compare into a queue or stack, two at a time.
- *Mirror rule:* left's left must match right's right, and left's right must match right's left.
