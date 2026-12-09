# 1248. Count Number of Nice Subarrays

**Commonly asked at:** Amazon, Google, Meta, Microsoft, Bloomberg, TikTok

Given an array of integers `nums` and an integer `k`, a subarray is called "nice" if it contains exactly `k` odd numbers. Return the number of nice subarrays.

**Example 1:**
```
Input: nums = [1,1,2,1,1], k = 3
Output: 2
Explanation: [1,1,2,1] and [1,2,1,1] each contain exactly 3 odd numbers.
```

**Example 2:**
```
Input: nums = [2,4,6], k = 1
Output: 0
Explanation: There are no odd numbers at all, so no subarray can contain exactly 1.
```

**Constraints:**
- 1 <= nums.length <= 5 * 10^4
- 1 <= nums[i] <= 10^5
- 1 <= k <= nums.length

## Approach

Scan once, counting odd values in a window. When the window reaches k odds, advance the left boundary through any leading even values and through the first odd value. Each starting position skipped in this process produced exactly k odds before the move.

Keep that number of valid starts for subsequent even values, since adding an even preserves the odd count. Reset it when a new odd arrives and compute the next group of starts. If k is zero, only runs of even numbers contribute.

**Time complexity:** O(n).
**Space complexity:** O(1).

## Walkthrough

In `[1,1,2,1,1]` with k = 3, the fourth element makes the first three-odd window. Only start 0 works for that endpoint. The last element introduces another odd and makes start 1 valid. The other endpoints do not have three odds, so the result is 2.

## Common mistakes

- Reset the count of starts when an odd arrives.
- Keep all leading-even start choices, even though they contribute no odds.

## Follow-ups

- *Cleaner formulation:* the answer is `atMost(k) - atMost(k - 1)`, where `atMost` is a plain sliding window over the odd count.
- *Same idea, different array:* map each value to 0 or 1 by parity and this becomes Subarray Sum Equals K with prefix counts.
