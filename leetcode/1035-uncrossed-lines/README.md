# 1035. Uncrossed Lines

**Commonly asked at:** Amazon

You're given two integer arrays `nums1` and `nums2`. Draw connecting lines between equal values (one line per pair), where each number can only be used by one line, and lines cannot cross. Return the maximum number of lines you can draw this way.

**Example 1:**
```
Input: nums1 = [1,4,2], nums2 = [1,2,4]
Output: 2
Explanation: Connect the two 1s and the two 4s (or the two 1s and the two 2s) — the lines drawn in matching left-to-right order don't cross.
```

**Example 2:**
```
Input: nums1 = [2,5,1,2,5], nums2 = [10,5,2,1,5,2]
Output: 3
```

**Constraints:**
- 1 <= nums1.length, nums2.length <= 500
- 1 <= nums1[i], nums2[j] <= 2000

## Approach

Two lines cross exactly when they connect pairs out of relative order — so a valid, non-crossing set of connections is exactly a common subsequence of `nums1` and `nums2`: both sequences of connected values have to appear in the same relative order in each array. Maximizing the number of connections is therefore maximizing the length of the longest common subsequence (LCS), just applied to arrays of numbers instead of strings.

The DP is identical to the LCS recurrence: `dp[i][j]` is the LCS length of `nums1[:i]` and `nums2[:j]`. When `nums1[i-1] == nums2[j-1]`, that value can be connected, extending the LCS from the diagonal by one. Otherwise, take the best of skipping one element from either array.

**Time complexity:** O(m*n), where m and n are the two array lengths.

**Python auxiliary space:** O(min(m, n) + 1). Store one row over the shorter array and save the old diagonal before each update. This makes each matched pair extend a result that excludes both new endpoints.

## Walkthrough

Take `nums1 = [1, 2, 1]` and `nums2 = [1, 1, 2]`. Each cell counts the most lines using the corresponding prefix lengths.

| Length from first array | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 |
| 2 | 0 | 1 | 1 | 2 |
| 3 | 0 | 1 | 2 | 2 |

One optimal set joins index `0` to `0` and index `1` to `2`. Joining index `2` to `1` as well would cross the second line. The answer is `2`.

## Common mistakes

- Preserve order in both arrays. Identical frequency counts can still yield fewer lines than the total length.
- On equal values, extend the diagonal by one. It excludes both newly matched endpoints from the previous subproblem.
- On a mismatch, take the larger of the top and left cells. These represent dropping one endpoint from consideration.

## Follow-ups

- *It is the longest common subsequence* of the two arrays.
- *Table can roll* to one row.
