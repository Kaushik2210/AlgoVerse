# 59. Spiral Matrix II

**Commonly asked at:** Microsoft, Amazon

Given a positive integer `n`, generate an `n x n` matrix filled with the numbers `1` to `n^2` in spiral order.

**Example 1:**
```
Input: n = 3
Output: [[1,2,3],[8,9,4],[7,6,5]]
```

**Example 2:**
```
Input: n = 1
Output: [[1]]
```

**Constraints:**
- 1 <= n <= 20

## Approach

This is the inverse of "traverse a matrix in spiral order" — instead of reading values off an existing grid, values are written into a blank grid while walking the same spiral path.

Keep four boundaries: `top`, `bottom`, `left`, `right`, starting at the edges of the grid, and a counter starting at 1. Walk right across the top row (filling in the counter as you go and incrementing it each step), then shrink `top` down by one; walk down the right column, then shrink `right` in by one; walk left across the bottom row, then shrink `bottom` up by one; walk up the left column, then shrink `left` out by one. Repeat this four-sided loop until the boundaries cross (`top > bottom` or `left > right`), which happens naturally once every cell has been filled — for an odd `n` the very last step is a single center cell handled by the same loop without any special case, because the loop condition is checked before each side is walked.

Since it's an `n x n` square (not a general rectangle), there's no need to guard against the boundaries crossing mid-side the way a non-square spiral traversal sometimes requires — checking `top <= bottom` and `left <= right` before each of the four walks is enough.

**Time complexity:** O(n^2) — every cell is visited and written exactly once.

**Space complexity:** O(n^2) for the output matrix (O(1) extra beyond that).

## Walkthrough

Set `n = 4`. The first top pass writes 1 through 4, then the right pass writes 5 through 7 under the top-right corner. The bottom pass writes 8 through 10 right to left, and the left pass writes 11 and 12 from bottom to top. The remaining boundaries are rows 1 through 2 and columns 1 through 2.

On the inner layer, the top pass writes 13 and 14, the right pass writes 15, and the bottom pass writes 16. The left pass has no rows remaining. The method returns this matrix.

```text
[[ 1,  2,  3,  4],
 [12, 13, 14,  5],
 [11, 16, 15,  6],
 [10,  9,  8,  7]]
```

## Common mistakes

- Shrink the corresponding boundary after each side so adjacent passes do not write the same corner twice.
- Keep the counter across layer transitions so the inner layer starts at 13 in this example.
- Use descending ranges for the bottom and left passes.

## Follow-ups

- *Four shrinking boundaries* (top, bottom, left, right) fill the matrix layer by layer.
- *Reading version:* Spiral Matrix walks the same path and collects values instead.
