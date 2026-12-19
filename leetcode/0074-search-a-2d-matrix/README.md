# 74. Search a 2D Matrix

Given a non-empty rectangular matrix whose rows are sorted and whose first value in each row is greater than the last value in the previous row, return whether a target is present.

For `[[1,3,5],[7,9,11]]`, target `9` returns `true` and target `8` returns `false`.

## Approach

The row ordering makes the matrix equivalent to one sorted sequence. Treat index `i` in that sequence as row `i // cols` and column `i % cols`. Binary-search the half-open range from 0 through `rows * cols` for the first value at least as large as the target. Check the resulting position if it lies inside the matrix.

**Time complexity:** O(log(mn)) for m rows and n columns.

**Space complexity:** O(1).

## Walkthrough

Search `[[1,3,5],[7,9,11]]` for `9`. The flattened positions contain `[1,3,5,7,9,11]`. The first midpoint is index 3, containing 7, so discard positions 0 through 3. Index 5 contains 11, so keep the left half. Index 4 contains 9. The first value at least 9 is 9, so return `true`.

## Common mistakes

- Divide and take the remainder using the number of columns, even when the matrix is not square.
- Guard the final lookup when the target exceeds every entry.
- Apply this flattening only when consecutive rows are globally ordered.
