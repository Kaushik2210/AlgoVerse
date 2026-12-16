# 305. Number of Islands II

**Commonly asked at:** Google, Amazon

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

You're given an `m x n` grid, entirely water at the start. You're given a list `positions` where `positions[i] = [ri, ci]` turns that cell into land, one at a time, in order. After each addition, count the number of islands (a group of land cells connected horizontally/vertically). Return an array with the island count after every addition.

**Example 1:**
```
Input: m = 3, n = 3, positions = [[0,0],[0,1],[1,2],[2,1]]
Output: [1,1,2,3]
Explanation: adding (0,0) -> 1 island. Adding (0,1), adjacent to (0,0) -> still 1. Adding (1,2), not adjacent to any land -> 2. Adding (2,1), not adjacent to any land -> 3.
```

**Example 2:**
```
Input: m = 1, n = 1, positions = [[0,0]]
Output: [1]
```

**Constraints:**
- 1 <= m, n, positions.length <= 10^4
- positions[i].length == 2
- 0 <= ri < m, 0 <= ci < n

## Approach

Recomputing islands with a fresh BFS/DFS flood-fill after every single addition would be O(k * m * n) — way too slow. This screams union-find: land only ever gets *added*, never removed, so every addition is naturally an "incremental union" operation, exactly what a disjoint-set structure is built for.

Use a union-find to track which land cells are connected. Java and C++ map each added cell's key `row * n + col` to a compact union-find index. A missing key represents water, so no storage is needed for untouched cells. Python uses dense arrays for the grid and union-find. For each incoming position `(r, c)`:
- If it's already land (a duplicate position appearing again in the input), nothing changes — just record the current island count again.
- Otherwise, mark it land and optimistically assume it starts a brand-new island, incrementing the running island count.
- Then check its up to 4 neighbors: for every neighbor that's already land, try to union the new cell with it. Each successful union (meaning the two cells weren't already in the same set) means two previously-separate islands just got merged into one — decrement the island count once per successful union.

Because union-find's `find` uses path compression and `union` joins smaller trees to larger ones or uses union-by-rank, each operation is nearly O(1) amortized (technically O(α(n)), the inverse Ackermann function, which is effectively constant for any realistic input size). Recording the island count after processing each position gives the full answer array directly.

**Java and C++:** O(k * α(k)) expected time and O(k) auxiliary space for k additions. The hash map and union-find are sized by the number of additions, independent of the area of the grid.

**Python:** O(m * n + k * α(m * n)) time and O(m * n) auxiliary space for its dense arrays.

## Walkthrough

Use a `1 x 3` grid and `positions = [[0, 0], [0, 2], [0, 1], [0, 1]]`. The two end cells have grid keys 0 and 2 and produce counts 1 and 2. Adding the middle cell (key 1) briefly raises the count to 3. Its union with key 0 lowers the count to 2, and its union with key 2 lowers it to 1. The repeated middle cell is already land, so the method appends 1 again and returns `[1, 2, 1, 1]`.

## Common mistakes

- Use the column count as the stride in `row * n + col`.
- Decrease the count only when a union succeeds. Two neighboring cells may already belong to the same island.
- Append the current count even when an addition repeats an existing land cell.

## Follow-ups

- *Union-find over added cells:* each new land cell adds one island, then every successful union with a neighbour removes one.
- *Duplicate additions:* ignore a cell that is already land.
