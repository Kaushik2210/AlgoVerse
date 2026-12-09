# 2246. Longest Path With Different Adjacent Characters

**Commonly asked at:** Amazon, Microsoft, Uber

You're given a tree with `n` nodes rooted at node 0, described by a `parent` array (`parent[0] = -1`, and `parent[i]` is the parent of node `i` for `i >= 1`), plus a string `s` where `s[i]` is the character assigned to node `i`. Return the length (number of nodes) of the longest path in the tree where no two adjacent nodes on the path share the same character.

**Example 1:**
```
Input: parent = [-1,0,0,1,1,2], s = "abacbe"
Output: 3
Explanation: one longest valid path is 3 -> 1 -> 0 (characters c, b, a).
```

**Example 2:**
```
Input: parent = [-1,0,0,0], s = "aabc"
Output: 3
Explanation: the path 2 -> 0 -> 3 works (characters b, a, c); node 1 shares its character "a" with the root so it can't extend past it.
```

**Constraints:**
- n == parent.length == s.length
- 1 <= n <= 10^5
- 0 <= parent[i] <= n - 1 for i >= 1
- parent[0] == -1
- parent represents a valid tree
- s consists of only lowercase English letters

## Approach

This is a tree-diameter style problem: the longest valid path either stays entirely within one subtree or passes through some node as its "peak," combining its two best downward branches. The twist here is that a branch only counts if consecutive characters along it actually differ.

Do a post-order traversal (children fully processed before their parent). For each node `u`, define `longest_down[u]` as the length of the longest valid chain starting at `u` and going strictly downward. To compute it, look at every child `c` of `u`: if `s[c] != s[u]`, that child's own `longest_down[c]` chain can be appended onto `u`, giving a candidate chain length of `longest_down[c] + 1` through `u`. Skip matching-character edges when extending a path through `u`. The traversal still processes those children's subtrees.

Track the best and second-best such child chain lengths (`best1` and `best2`) among valid children. `longest_down[u] = 1 + best1` (just `u` extended by its best usable child). The best path with `u` as its peak connects both branches: `1 + best1 + best2` — `u` itself plus its two best distinct valid downward chains. Update the running answer with this value at every node, since the true longest path's peak could be anywhere in the tree.

The Python implementation gets post-order by counting unprocessed children. Start with the leaves. Each ready node updates its parent, then removes one child from the parent's count, even if their characters match. When the count reaches zero, the parent is ready to pass its result upward. The parent already stores its best chain from previously processed children, so combine that chain with the current child before updating the stored value.

**Time complexity:** O(n). Each child contributes once.

**Space complexity:** O(n) for pending child counts, the ready stack, and downward chain lengths. The parent array supplies all the edges needed for upward traversal.

## Walkthrough

```text
Input: parent = [-1, 0, 0, 1, 2, 2, 5], s = "abbcbad"
Output: 6
```

1. Process children before their parents. The leaves `3`, `4`, and `6` each have a downward length of `1`.
2. Node `1` extends to `3` for length `2`. Node `5` extends to `6` for length `2`, and node `2` extends that chain for length `3`. The edge `2 -> 4` is skipped because both nodes have character `b`.
3. At node `0`, the usable child lengths are `2` and `3`. Its downward length is `4`, and the path through both branches has length `1 + 2 + 3 = 6`. The path is `3 -> 1 -> 0 -> 2 -> 5 -> 6`.

## Common mistakes

- Compare characters across each parent-child edge and keep processing the child's subtree when that edge is unusable.
- Extend the parent with the best single child chain. Use the two largest valid child lengths when updating the overall answer.
- Count nodes by starting each leaf's downward length at `1`.

## Follow-ups

- *Same structure as diameter:* at each node, keep the two longest child chains whose first character differs from the node's.
- *Report chain and candidate separately:* return one chain to the parent, but update the global answer with both chains plus the node.
