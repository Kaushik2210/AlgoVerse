# 980. Unique Paths III

**Commonly asked at:** Google

You're given an `m x n` grid where `1` marks the starting square, `2` marks the ending square, `0` marks squares you can walk on freely, and `-1` marks obstacles you can never walk on. Starting from the `1` square, find the number of distinct paths that walk on **every non-obstacle square exactly once** and finish on the `2` square. You can move up, down, left, or right, but never diagonally, and never onto an obstacle or off the grid.

**Example 1:**
```
Input: grid = [[1,0,0,0],[0,0,0,0],[0,0,2,-1]]
Output: 2
Explanation: there are two 4-directional paths that cover every 0, start at the 1, and end at the 2, without stepping on the -1.
```

**Example 2:**
```
Input: grid = [[1,0,0,0],[0,0,0,0],[0,0,0,2]]
Output: 4
```

**Example 3:**
```
Input: grid = [[0,1],[2,0]]
Output: 0
Explanation: there's no path that walks over every non-obstacle square exactly once and ends at 2.
```

**Constraints:**
- `1 <= m, n <= 20`
- `1 <= m * n <= 20`
- `-1 <= grid[i][j] <= 2`
- There's exactly one starting square and exactly one ending square

## Approach

A path must visit every traversable cell exactly once. With at most 20 grid cells, a bitmask can record which cells are still unvisited. Give each non-obstacle cell a bit and precompute its neighbors as another mask.

A state contains the current cell and the mask of remaining cells. Intersect that mask with the current cell's neighbors to choose a next step. Remove the chosen bit when recursing. Different paths reaching the same state have the same possible completions, so cache the count for that state.

The mask starts with every traversable cell except the start. Reaching the end counts only when the remaining mask is empty. The search uses the mask throughout and preserves the input grid.

**Time complexity:** O(K * 2^K) in the worst case for K traversable cells. Each state has at most four transitions.
**Space complexity:** O(K * 2^K) for memoized states in the worst case, plus O(K) space for the recursion and neighbor masks.

## Walkthrough

```text
1  2  0
0  0  0
```

Moving right immediately reaches the end with four unvisited cells, so that state returns zero. The path `down, right, right, up, left` clears one bit per move and reaches the end with an empty mask. The answer is one.

## Common mistakes

- Include the end in the initial unvisited mask, and exclude the start.
- Stop immediately on the end. An early arrival cannot leave and return later.
- Cache both the cell and the mask. The number of ways onward depends on which cells remain.

## Follow-ups

- *Backtracking:* count the empty cells first and a path counts only if it ends at the target after visiting all of them.
- *Bitmask DP* is possible for small grids but backtracking is simpler.
