# 1171. Remove Zero Sum Consecutive Nodes from Linked List

**Commonly asked at:** Amazon, Google, Uber, Bloomberg, TikTok

Given the head of a linked list, repeatedly delete consecutive sequences of nodes that sum to 0 until no such sequence exists, then return the head of the final list. Different valid removal orders may leave different results.

**Example 1:**
```
Input: head = [1,2,-3,3,1]
Output: [3,1]
Explanation: Removing the prefix [1,2,-3] leaves [3,1]. Removing the adjacent pair [-3,3] instead leaves [1,2,1]. Neither remaining list contains a zero-sum run.
```

**Example 2:**
```
Input: head = [1,2,3,-3,4]
Output: [1,2,4]
```

**Example 3:**
```
Input: head = [1,2,3,-3,-2]
Output: [1]
```

**Constraints:**
- The number of nodes is in the range [1, 1000]
- -1000 <= Node.val <= 1000

## Approach

Keep a map from running prefix sums to nodes still in the list. Seed it with prefix zero on a dummy node. When a prefix repeats, the nodes after its earlier occurrence up through the current node sum to zero. Splice that range out.

Before relinking, walk the removed range to erase its intermediate prefixes from the map. Preserve the repeated prefix itself because its earlier node remains in the list. The running sum stays valid after the splice, since the removed range totals zero.

Java and C++ use two passes. The first stores the last node for each prefix. The second jumps from each surviving node to the node after the last matching prefix, skipping the full zero-sum span at once.

**Time complexity:** O(n) expected. Each node is processed once and can be visited once more when its range is removed.
**Space complexity:** O(n) worst case for live prefixes.

## Walkthrough

For `[1,2,-3,3,1]`, the first three inputs produce prefixes 1, 3, and 0. The repeated zero removes `[1,2,-3]`. Erase prefixes 1 and 3 and keep the dummy's zero. When the next 3 produces prefix 3 again, it starts a new entry. The result is `[3,1]`.

## Common mistakes

- Seed zero using a dummy so a removable range can begin at the head.
- Remove stale prefixes when cutting nodes out.
- Keep the earlier node for the prefix that triggered the cut.

## Follow-ups

- *Why it works:* two equal prefix sums mean the nodes between them add to zero. The same observation powers Subarray Sum Equals K.
- *Which survivor:* when several zero-sum spans overlap, keeping the last occurrence of each prefix sum removes the longest span first.
