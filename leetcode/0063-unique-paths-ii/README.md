# 63. Unique Paths II

A robot starts at the top-left of a non-empty grid and can move only right or down. Cells marked `1` are obstacles, and cells marked `0` are open. Return the number of paths to the bottom-right cell. The final answer fits in a signed 32-bit integer.

For `[[0,0,0],[0,1,0],[0,0,0]]`, there are two paths. For `[[0,1],[0,0]]`, there is one.

## Approach

Keep one array of path counts, one per column. Before updating a cell, its entry counts paths from above. The entry immediately to its left already counts paths from the current row. Add those two counts for an open cell. Set the count to zero at an obstacle, since no path can pass through it.

Start with one path at the first column before processing the first row. This also handles a blocked starting cell, which resets that count to zero.

A partial count can exceed the final answer if later obstacles block all those paths. Java and C++ cap intermediate values at the signed 32-bit maximum after adding in a wider type. Counts are non-negative, so this preserves any final answer that fits in the stated range.

**Time complexity:** O(mn) for m rows and n columns.

**Space complexity:** O(n) for one row of counts.

## Walkthrough

For `[[0,0,0],[0,1,0],[0,0,0]]`, the counts after the first row are `[1,1,1]`. The center obstacle resets the middle count, giving `[1,0,1]` after the second row. The final row produces `[1,1,2]`, so the answer is 2.

## Common mistakes

- Reset the path count at an obstacle, including at the start or destination.
- Use the updated left neighbor and the previous-row value at the current column.
- Use wide arithmetic for intermediate counts before applying any cap.
