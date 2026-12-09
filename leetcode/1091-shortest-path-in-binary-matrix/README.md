# 1091. Shortest Path in Binary Matrix

**Commonly asked at:** Google, Amazon

Given an `n x n` binary matrix `grid`, return the length of the shortest **clear path** from top-left `(0, 0)` to bottom-right `(n-1, n-1)`. A clear path only passes through cells with value `0`, and moves in any of the 8 directions (including diagonals) between adjacent cells. The path length is the number of visited cells. Return `-1` if no such path exists.

**Example 1:**
```
Input: grid = [[0,1],[1,0]]
Output: 2
Explanation: The only clear cells are (0,0) and (1,1), and they're diagonally adjacent.
```

**Example 2:**
```
Input: grid = [[0,0,0],[1,1,0],[1,1,0]]
Output: 4
Explanation: (0,0) -> (0,1) -> (1,2) -> (2,2), moving diagonally past the walls in the middle column, is a path of length 4.
```

**Example 3:**
```
Input: grid = [[1,0,0],[1,1,0],[1,1,0]]
Output: -1
Explanation: The starting cell (0,0) itself is blocked.
```

**Constraints:**
- n == grid.length == grid[i].length
- 1 <= n <= 100
- grid[i][j] is 0 or 1

## Approach

Every horizontal, vertical, or diagonal step has equal cost. Start breadth-first search from both endpoints, then expand one full layer of whichever frontier is smaller. Check for a connection to the opposite frontier before rejecting visited cells. Each expansion adds one move to the potential route. The first meeting gives the shortest route.

Return -1 for a blocked endpoint or when either frontier empties. An open one-cell grid has path length one.

**Time complexity:** O(n^2) in the worst case.
**Space complexity:** O(n^2) for both frontiers and visited bytes.

## Walkthrough

```text
0 1 1
1 0 1
1 0 0
```

The top-left frontier can reach only the center. From the center, the search reaches the opposite frontier at the bottom-right corner. The path visits three cells in two moves.

## Common mistakes

- Count cells, including both endpoints when they differ.
- Allow diagonal movement.
- Check for a meeting before discarding a visited neighbor.

## Follow-ups

- *Eight-way breadth-first search* over cells holding 0.
- *Check both endpoints:* if the start or end is blocked, the answer is -1.
