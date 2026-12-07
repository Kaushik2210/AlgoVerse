# 79. Word Search

**Commonly asked at:** Amazon, Microsoft, Bloomberg, Uber

You're given an `m x n` grid of characters `board` and a string `word`. Return true if `word` can be traced out by moving between horizontally or vertically adjacent cells, without reusing the same cell twice in one path.

**Example 1:**
```
Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"
Output: true
```

**Example 2:**
```
Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCB"
Output: false
Explanation: The only B has already been used by the time the path reaches C. The final B would reuse that cell.
```

**Constraints:**
- m == board.length, n == board[i].length
- 1 <= m, n <= 6
- 1 <= word.length <= 15

## Approach

This is a search problem — try to trace the word out starting from every cell, and at each step branch into every direction that continues matching. The trick is doing it without accidentally reusing a cell within the same attempt.

Python first checks that the board contains enough copies of every letter in the word. Because a path cannot reuse a cell, one missing copy rules out the word without a search. Passing the count check still leaves the adjacency problem to solve.

For every starting cell in the grid, run a depth-first search: `dfs(r, c, i)` asks "can the rest of the word, starting from `word[i]`, be traced starting at cell `(r, c)`?" If `i` has already reached the end of the word, that path already succeeded — return true. Otherwise, bail out immediately if the position is out of bounds or the cell's letter doesn't match `word[i]`. If it does match, temporarily mark that cell as visited (overwrite it with a sentinel character like `'#'`, since board cells are alphabetic and `'#'` can never match a letter), then recurse into all four neighbors looking for `word[i+1]`. Afterward, restore the original character — this is the backtracking step, and it's essential: a cell that's off-limits for *this* path might be perfectly fine to reuse for a different path branching from a different starting cell.

If any of the four directions leads to a full match, propagate `true` back up. If a starting cell never finds a path, move to the next one; if none of them work, the word isn't present.

**Time complexity:** O(m * n * 4^L) — where L is the length of the word; from each of the m*n starting cells, the search branches up to 4 ways at each of up to L steps.

**Space complexity:** O(L) for the recursion stack, plus constant space for the Python counts over the fixed alphabet. The search restores each board cell as it backtracks.

## Walkthrough

Board rows `ABCE / SFCS / ADEE`, word `ABCCED`

```
A(0,0) B(0,1) C(0,2) C(1,2) E(2,2) D(2,1)
```

## Common mistakes

- Test `i == len(word)` before the bounds check, or a match ending on the board edge can be missed.
- Restore the cell even when the branch succeeds, so the board is left unchanged.

## Follow-ups

- *Reduce starting points:* search the word backwards if its last letter is rarer. Every valid path can be followed in either direction.
