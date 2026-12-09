# 695. Max Area of Island

**Commonly asked at:** Amazon, Facebook

You're given an `m x n` binary grid where `1` represents land and `0` represents water. An island is a group of `1`s connected 4-directionally (up/down/left/right, not diagonally). Return the area (number of cells) of the largest island, or 0 if there's no island.

**Example 1:**
```
Input:
[[0,0,1,0,0],
 [0,0,0,0,0],
 [0,1,1,0,0],
 [0,1,0,0,0]]

Output: 3
Explanation: the L-shaped island of three connected 1s in the bottom-left area is the largest
```

**Example 2:**
```
Input: [[0,0,0],[0,0,0]]
Output: 0
```

**Constraints:**
- m == grid.length, n == grid[i].length
- 1 <= m, n <= 50
- grid[i][j] is 0 or 1

## Approach

This is a straightforward flood-fill counting problem. Scan every cell; whenever an unvisited land cell (`1`) is found, that's the start of a new island — flood-fill outward from it (DFS or BFS in the 4 directions), counting how many land cells belong to that connected component, and mark each visited cell so it's never counted or explored again. Track the maximum area seen across all islands found during the scan.

Python keeps one visited byte per cell and marks land as soon as it enters the DFS stack. The original grid remains available for a second computation.

**Time complexity:** O(m*n), since each cell is scanned once and visited at most once.
**Space complexity:** O(m*n) worst case for the visited flags and traversal stack.

## Walkthrough

Flood the first land cell in this grid. Coordinates are zero-based.

```text
1  1  0  0
0  1  1  0
1  0  0  1
```

From `(0,0)`, the flood reaches `(0,1)`, `(1,1)`, and `(1,2)`, for an area of 4. The two cells in the bottom row are isolated. Each touches the large island diagonally, which does not join them to it.

Mark each cell as visited when pushing it, then increment the current island's area when popping it. This makes the area equal to the number of distinct cells processed.

## Common mistakes

- Mark a cell when pushing it onto the stack so different neighbors cannot schedule it twice.
- Reset the area for every flood and keep the largest result. The goal is the size of one island.

## Follow-ups

- *Return the area from the search itself,* adding one for each newly visited land cell.
- *Mark visited in place* by overwriting the cell if mutation is allowed.
