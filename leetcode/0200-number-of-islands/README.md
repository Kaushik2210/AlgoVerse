# 200. Number of Islands

**Commonly asked at:** Amazon, Google, Meta, Microsoft, Bloomberg

You're given a 2D grid of `'1'`s (land) and `'0'`s (water). An island is a group of land cells connected horizontally or vertically (not diagonally), surrounded by water. Count how many islands there are.

**Example 1:**
```
Input: grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
Output: 1
```

**Example 2:**
```
Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3
```

**Constraints:**
- 1 <= grid.length, grid[i].length <= 300
- `grid[i][j]` is `'0'` or `'1'`

## Approach

There isn't really a slower brute force to contrast against here — the natural approach *is* the efficient one, the trick is just making sure you don't recount cells that belong to an island you've already found.

Scan every cell in the grid. When you find a `'1'`, count a new island and push that cell onto an explicit stack. Flip it to `'0'` immediately. While the stack has work, pop a cell and push each in-bounds land neighbor above, below, left, or right, marking it the same way. The outer scan resumes once the entire island has been marked.

Because every cell is only ever flood-filled once (once visited, it's excluded from all future searches), the total work across every flood fill combined is still bounded by the size of the grid.

**Time complexity:** O(rows * cols) — every cell is visited by the outer scan once and by a flood fill at most once.

**Space complexity:** O(rows * cols) worst-case auxiliary space for the explicit stack. The implementations modify the input grid in place.

## Walkthrough

```
1 1 0      scan (0,0): land -> island 1, sink all connected cells
0 1 0      scan (2,2): land -> island 2
0 0 1      total 2
```

`(2,2)` touches `(1,1)` only diagonally, so it is a separate island.

From `(0,0)`, the first flood fill pushes `(0,1)`, which in turn reaches `(1,1)`. Each of those cells is marked before it can be pushed again.

## Common mistakes

- Mark a cell when you **push** it, not when you pop it, or it can be queued twice.
- The grid holds strings, so compare with `'1'`, not `1`.

## Follow-ups

- *The input must not change.* Keep a separate visited set.
- *Land is added one cell at a time* (LeetCode 305): use Union-Find.
