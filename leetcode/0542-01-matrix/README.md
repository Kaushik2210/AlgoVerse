# 542. 01 Matrix

**Commonly asked at:** Amazon, Facebook

Given an `m x n` binary matrix `mat`, return the distance to the nearest `0` for each cell, where distance is measured in steps between orthogonally adjacent cells (up/down/left/right).

**Example 1:**
```
Input:
[[0,0,0],
 [0,1,0],
 [0,0,0]]

Output:
[[0,0,0],
 [0,1,0],
 [0,0,0]]
```

**Example 2:**
```
Input:
[[0,0,0],
 [0,1,0],
 [1,1,1]]

Output:
[[0,0,0],
 [0,1,0],
 [1,2,1]]
```

**Constraints:**
- m == mat.length, n == mat[i].length
- 1 <= m, n <= 10^4
- 1 <= m*n <= 10^4
- mat[i][j] is 0 or 1
- At least one cell of mat is 0

## Approach

A multi-source BFS from all zeros is one solution. This solution uses two sweeps of the output matrix to propagate distances without allocating a queue. Start with distance zero at each zero cell and a value greater than the largest possible Manhattan distance elsewhere.

The forward sweep considers the top and left neighbors. The backward sweep considers the bottom and right neighbors. On a grid with no obstacles, a shortest path can use the required down or right moves first, followed by the required up or left moves. The forward sweep handles the first moves and the backward sweep handles the rest.

**Time complexity:** O(m * n) for two scans.
**Space complexity:** O(1) auxiliary space excluding the returned distance matrix.

## Walkthrough

```text
input          final distances
0  1  1        0  1  1
1  1  0        1  1  0
1  1  1        2  2  1
```

The bottom-middle cell has distance 3 after the forward sweep. In the backward sweep its right neighbor has distance 1 from the zero above it, so the bottom-middle cell improves to 2.

## Common mistakes

- Keep zero cells at distance zero as potential sources.
- Sweep in reverse row and column order during the second pass.
- This shortcut relies on an open grid. Obstacles can force a shortest path to alternate directions more than these two sweeps allow.

## Follow-ups

- *Multi-source breadth-first search:* queue every zero first, so each cell is reached first by its nearest zero.
- *Two-pass DP alternative:* sweep top-left then bottom-right taking the minimum neighbour plus one.
