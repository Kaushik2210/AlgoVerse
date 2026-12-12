# 778. Swim in Rising Water

**Commonly asked at:** Google

You are given an `n x n` integer matrix `grid` where each value `grid[i][j]` represents the elevation at that point `(i, j)`. It starts raining, and water gradually rises over time. At time `t`, the water level is `t`, meaning any cell with elevation less than equal to `t` is submerged or reachable.

You can swim from a square to another 4-directionally adjacent square if and only if the elevation of both squares individually are at most `t`. You can swim infinite distances in zero time. Of course, you must stay within the boundaries of the grid during your swim.

Return the least time until you can reach the bottom right square `(n - 1, n - 1)` if you start at the top left square `(0, 0)`.

**Example 1:**
```
Input: grid = [[0,2],[1,3]]
Output: 3
Explanation:
At time 0, you are in grid location (0, 0).
You cannot go anywhere else because 4-directionally adjacent neighbors have a higher elevation than t = 0.
You cannot reach point (1, 1) until time 3.
When the depth of water is 3, we can swim anywhere inside the grid.
```

**Example 2:**
```
Input: grid = [[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]
Output: 16
```

**Constraints:**
- n == grid.length == grid[i].length
- 1 <= n <= 50
- 0 <= grid[i][j] < n^2
- Each value grid[i][j] is unique.

## Approach

At time t, precisely the cells at elevation t or below are passable. Activate them in elevation order and use union-find to connect each newly active cell to its active neighbors. When the two corners first belong to the same component, the current time is the minimum.

The n-by-n grid contains every distinct elevation from 0 through n squared minus one. Store each cell's position directly at its elevation index to recover activation order without comparison sorting.

The Java and C++ versions store raw cell elevations in their heaps and keep the largest popped elevation in a separate variable. A cell enters the frontier only after an adjacent cell is reachable, so this running maximum is the lowest water level reached so far.

**Time complexity:** O(n^2 * alpha(n^2)), using path compression and union by size.
**Space complexity:** O(n^2) for cell positions and components.

## Walkthrough

For `[[0,7,8],[1,6,5],[2,4,3]]`, the first three active cells connect down the left edge. When 3 activates, the bottom-right corner is still separate. Activation at elevation 4 joins the bottom-left and bottom-right sides through the middle cell. Return 4.

## Common mistakes

- Check that both endpoints are active before looking up their components.
- Activate only when the water has reached that cell's elevation.
- Union only adjacent active cells.

## Follow-ups

- *Dijkstra with max cost,* binary search on time with a flood fill, or union-find by increasing time.
- *All three give the same answer;* the answer is the lowest water level that connects the corners.
