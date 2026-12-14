# 1424. Diagonal Traverse II

**Commonly asked at:** Amazon, Google, Meta

You're given a 2D integer array `nums` where each row can be a different length (a jagged/ragged array). Return all the elements in diagonal order — same idea as diagonal traversal of a rectangular matrix, but the rows aren't all the same size.

**Example 1:**
```
Input: nums = [[1,2,3],[4,5,6],[7,8,9]]
Output: [1,4,2,7,5,3,8,6,9]
```

**Example 2:**
```
Input: nums = [[1,2,3,4,5],[6,7],[8],[9,10,11],[12,13,14,15,16]]
Output: [1,6,2,8,7,3,9,4,12,10,5,13,11,14,15,16]
```

**Constraints:**
- 1 <= nums.length <= 10^5
- 1 <= nums[i].length <= 10^5
- 1 <= sum of nums[i].length <= 10^5
- 1 <= nums[i][j] <= 10^9

## Approach

At the start of diagonal d, introduce row d if it exists. Put its first cell at the front of the queue because it has the highest row index in this diagonal. Every previously queued entry represents the next unread cell of an earlier row.

Read exactly the number of entries that were present after adding the new row. After reading a cell, add its right neighbor to the back of the queue only if one exists. The queue keeps the remaining rows in descending order for the next diagonal.

**Time complexity:** O(N) for N cells.
**Space complexity:** O(R) auxiliary space for R rows. At most one cell from each row is in the queue at a time.

## Walkthrough

For `[[7,8,9,10],[11],[12,13,14],[15,16]]`, start with 7, then read 11 before 8. The next diagonal reads 12 before 9. Diagonal three reads 15, 13, and 10, from the largest row index to the smallest. The full result is `[7,11,8,12,9,15,13,10,16,14]`.

## Common mistakes

- Introduce each row only once, when its first column belongs to the current diagonal.
- Add the newest row at the front, and process a fixed number of entries so right neighbors wait for the next diagonal.
- Check column bounds against the length of the current row.

## Follow-ups

- *Group by `i + j`:* within one diagonal, read from the bottom row upward.
- *Ragged rows:* iterate only over cells that exist, not the full bounding rectangle, or sparse input will time out.
