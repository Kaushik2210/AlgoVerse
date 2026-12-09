# 934. Shortest Bridge

**Commonly asked at:** Google, Amazon

You're given an `n x n` binary grid containing exactly two islands (groups of `1`s connected 4-directionally, with the two islands not touching each other). You may flip any number of `0`s to `1`s. Return the minimum number of `0`s you must flip to connect the two islands into one.

**Example 1:**
```
Input: grid = [[0,1],[1,0]]
Output: 1
```

**Example 2:**
```
Input: grid = [[0,1,0],[0,0,0],[0,0,1]]
Output: 2
```

**Constraints:**
- n == grid.length == grid[i].length
- 2 <= n <= 100
- `grid[i][j]` is `0` or `1`
- There are exactly two islands

## Approach

The number of flips needed to connect the islands is exactly the shortest 4-directional path (measured in water cells) between the two islands — so this is a shortest-path problem once we know where both islands are.

Flood-fill one island to mark every land cell in that component. While filling it, queue each neighboring water cell once. All those water cells can be reached with exactly one flip. Interior land does not need to enter the breadth-first queue.

Expand from the queued water in increasing flip count. Moving to a new water cell adds one flip. The first unmarked land cell belongs to the other island, so return the current flip count when you see it.

**Time complexity:** O(n^2), with each cell visited at most once.
**Space complexity:** O(n^2) for visited flags, the flood-fill stack, and the water queue.

## Walkthrough

```text
1 0 0 0
1 1 0 0
0 0 0 0
0 0 0 1
```

The first flood fill marks three land cells. The initial water queue contains `[(0,1),(1,2),(2,0),(2,1)]` in some order. One shortest route crosses water at `(1,2)`, `(1,3)`, and `(2,3)` before reaching the second island at `(3,3)`. Return 3.

## Common mistakes

- Seed the first layer with water adjacent to the entire first island, including shoreline far from the initial land cell.
- Count crossed water cells. The final step onto the second island costs zero flips.
- Use only horizontal and vertical neighbors for both phases. Diagonal contact does not connect land in this problem.

## Follow-ups

- *Two phases:* a depth-first search finds and marks one island, then a multi-source breadth-first search expands from all its cells until it touches the other island.
- *Answer:* the number of water cells crossed, one less than the distance to the cell.
