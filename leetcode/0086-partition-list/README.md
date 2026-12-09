# 86. Partition List

**Commonly asked at:** Amazon, Microsoft

Given the head of a linked list and a value `x`, rearrange the list so that all nodes with a value less than `x` come before all nodes with a value greater than or equal to `x`. The relative order of the nodes within each of the two groups should stay the same as in the original list.

**Example 1:**
```
Input: head = [1,4,3,2,5,2], x = 3
Output: [1,2,2,4,3,5]
```

**Example 2:**
```
Input: head = [2,1], x = 2
Output: [1,2]
```

**Constraints:**
- The number of nodes is in the range [0, 200]
- -100 <= Node.val <= 100
- -200 <= x <= 200

## Approach

Trying to do this by shuffling nodes around within a single list gets messy fast, since you'd be tracking multiple pointers just to insert nodes in the right spot while walking forward. It's much cleaner to build two separate lists as you go and glue them together at the end.

Walk the original list once, and for each node, decide which of two buckets it belongs in based on `node.val < x`: a "less" chain or a "greater-or-equal" chain. Use a dummy head for each chain plus a tail pointer, so appending a node is just `tail.next = node; tail = tail.next` — no special-casing the first node. Since you're just re-pointing `next` on the existing nodes (not creating new ones), the relative order within each chain is naturally preserved, because you visit the original list left to right.

Once the scan is done, splice the two chains together: `less_tail.next = greater_dummy.next` connects the end of the "less" chain to the start of the "greater" chain. The one trap here is that the last node of the greater-or-equal chain can still point to its old successor in the original list — so `greater_tail.next` must be explicitly set to `None` before splicing, otherwise you can end up with a cycle or a dangling reference to a node that got moved to the other chain.

**Time complexity:** O(n) — one pass through the list.

**Space complexity:** O(1) — nodes are relinked in place, no new nodes are allocated.

## Walkthrough

Partition `head = [5, 1, 3, 2]` around `x = 3`. During the scan, nodes 5 and 3 are appended to the greater-or-equal chain, and nodes 1 and 2 are appended to the less chain. The two chains, followed up to their respective tail pointers, are `5 -> 3` and `1 -> 2`.

Node 3 still points to node 2 from the original list. The method clears that link before connecting node 2 to node 5. It returns the head of the joined list, which reads `[1, 2, 5, 3]`.

## Common mistakes

- Append values equal to x to the greater-or-equal chain.
- Append at each chain's tail to preserve the original order within that chain.
- Clear the greater-or-equal tail's next pointer before the splice so a stale link cannot close a cycle.

## Follow-ups

- *Two dummy heads:* append nodes to a "smaller" and a "larger or equal" list in order, then join them. Relative order is preserved.
- *Remember to terminate* the second list, or the combined list can keep a stale link and form a cycle.
