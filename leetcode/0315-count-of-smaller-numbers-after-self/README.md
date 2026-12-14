# 315. Count of Smaller Numbers After Self

**Commonly asked at:** Google

You're given an integer array `nums`. Return a new array `counts` where `counts[i]` is the number of elements to the right of `nums[i]` that are strictly smaller than `nums[i]`.

**Example 1:**
```
Input: nums = [5,2,6,1]
Output: [2,1,1,0]
Explanation: to the right of 5 there are 2 smaller (2,1). To the right of 2 there's 1 smaller (1). To the right of 6 there's 1 smaller (1). To the right of 1 there's nothing.
```

**Example 2:**
```
Input: nums = [-1]
Output: [0]
```

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4

## Approach

Scan from right to left. A Fenwick tree stores the frequency of each value seen so far. Compress the values into increasing ranks so the tree size depends on the number of distinct values.

For each position, query the prefix ending one rank before the current value. That returns the number of strictly smaller values to its right. Then add the current value to the tree for earlier positions.

**Time complexity:** O(n log(U + 1)) for n values and U distinct ranks.
**Space complexity:** O(U) for the tree and distinct ranks, excluding the result. C++ also sorts a copy of the input and uses O(n) space for that copy.

## Walkthrough

For `[3,2,3,1]`, read 1 first and record zero. Reading the right-hand 3 counts that 1. Reading 2 counts 1 as well. The left-hand 3 counts 1 and 2, but its equal 3 is outside the queried prefix. In original order the result is `[2,1,1,0]`.

## Common mistakes

- Query through rank minus one so ties do not count.
- Scan right to left so every stored element belongs to the suffix.

## Follow-ups

- *Merge sort with indices:* when an element from the left half is placed, add the number of right-half elements already placed.
- *Alternative:* a Fenwick tree over compressed values, scanning right to left.
