# 215. Kth Largest Element in an Array

**Commonly asked at:** Amazon, Meta, Microsoft, Google, Apple

You're given an integer array `nums` and an integer `k`. Find the `k`th largest element in the array — not the `k`th distinct one, so duplicates count separately.

**Example 1:**
```
Input: nums = [3,2,1,5,6,4], k = 2
Output: 5
Explanation: sorted descending it's [6,5,4,3,2,1], and the 2nd largest is 5
```

**Example 2:**
```
Input: nums = [3,2,3,1,2,4,5,5,6], k = 4
Output: 4
Explanation: sorted descending it's [6,5,5,4,3,3,2,2,1], and the 4th largest is 4
```

**Constraints:**
- 1 <= k <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4

## Approach

The kth largest value is at index `n - k` in ascending order. Quickselect finds that index without sorting every element. Partition the current range around a randomly chosen pivot, moving values smaller than the pivot to the left and larger values to the right. Equal values occupy the interval between them.

If the target index is in the equal interval, return the pivot. Otherwise continue on only the side containing the target. Grouping equal values resolves their entire rank interval in one pass. Python partitions a copy so the input order is preserved.

**Time complexity:** O(n) expected with random pivots and O(n^2) worst case.
**Space complexity:** O(n) for the input copy, with constant state for the iterative partition.

## Walkthrough

For `[3,2,1,5,6,4]` with `k = 2`, the target ascending index is 4. If the first pivot is 4, the left values are 3, 2, and 1, and the right values are 5 and 6. The pivot itself occupies index 3. Continue on the right side and return 5 at index 4.

## Common mistakes

- Convert the kth largest to index `n - k`, using zero-based indexing.
- Count equal values as separate ranks.
- When swapping a larger value out of the scan position, examine the replacement before advancing the scan.

## Follow-ups

- A bounded min-heap uses O(k) space and is suitable for streaming input (LeetCode 703).
