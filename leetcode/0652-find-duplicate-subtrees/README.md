# 652. Find Duplicate Subtrees

**Commonly asked at:** Amazon, Facebook, Google

You're given the root of a binary tree. Return the roots of all subtrees that appear more than once — subtrees with the exact same structure and node values. Only one root per distinct duplicated subtree shape needs to be returned, even if that shape repeats three or more times.

**Example 1:**
```
Input: root = [1,2,3,4,null,2,4,null,null,4]
Output: [[2,4],[4]]
Explanation: The subtree rooted at value 4 (a single leaf node) appears three times, and the subtree [2,4] appears twice. Each duplicated shape is only returned once.
```

**Example 2:**
```
Input: root = [2,1,1]
Output: [[1]]
```

**Example 3:**
```
Input: root = [2,2,2,3,null,3,null]
Output: [[2,3],[3]]
```

**Constraints:**
- The number of nodes is in the range [1, 5000]
- -200 <= Node.val <= 200

## Approach

Traverse the tree in postorder with an explicit stack. First schedule each node to be processed after its children, then use the children's integer IDs to form the key `(node.val, left_id, right_id)`. Reserve ID 0 for a missing child. Reuse the same ID whenever a key repeats and assign a fresh positive ID to each new key.

Count occurrences by ID and append the current node when its count reaches two. Each key contains a fixed number of integers, and the parent consumes the IDs saved for its children.

**Time complexity:** O(n) expected. Each node uses a fixed number of hash table operations on constant-size keys.

**Space complexity:** O(n) for the interned keys and occurrence counts, plus O(h) auxiliary space for the stack and pending child IDs, where h is the tree height.

## Walkthrough

Consider a root with value 0 and two children with value 2. The left 2 has only a left leaf of value 4. The right 2 has only a right leaf of value 4.

```text
subtree       key       ID
leaf 4        (4, 0, 0)  1
left 2        (2, 1, 0)  2
right 2       (2, 0, 1)  3
```

Both leaves receive ID 1, so the second leaf 4 is returned. The two nodes valued 2 have different shapes and do not form a duplicate pair.

## Common mistakes

- Use ID 0 for missing children and keep the left and right IDs in their own positions. The two larger subtrees then receive different IDs.
- Add a representative only when its count reaches two. A third occurrence should not add another result.

## Follow-ups

- *Avoid long strings:* give each distinct `(left id, value, right id)` triple a small integer id, so each node costs O(1) instead of O(subtree size).
- *Report each duplicate once:* add a root to the answer only when its serialization count reaches exactly two.
