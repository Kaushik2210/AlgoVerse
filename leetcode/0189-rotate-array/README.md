# 189. Rotate Array

**Commonly asked at:** Amazon, Microsoft

Given an integer array `nums`, rotate it to the right by `k` steps, where `k` is non-negative. Do it in place, modifying `nums` directly.

**Example 1:**
```
Input: nums = [1,2,3,4,5,6,7], k = 3
Output: [5,6,7,1,2,3,4]
```

**Example 2:**
```
Input: nums = [-1,-100,3,99], k = 2
Output: [3,99,-1,-100]
```

**Constraints:**
- 1 <= nums.length <= 10^5
- -2^31 <= nums[i] <= 2^31 - 1
- 0 <= k <= 10^5

## Approach

A rotation by `k` moves the last `k` elements to the front and shifts everything else right, which is fiddly to do directly without extra buffers or O(n*k) shifting. There's a neat trick using three reversals that does it in place in linear time.

First, note `k` might be larger than the array length, so normalize with `k %= n` — rotating by `n` is a no-op, so only the remainder matters.

The reversal trick: reverse the entire array, then reverse the first `k` elements, then reverse the remaining `n - k` elements. Reversing the whole thing puts everything in reverse order, which correctly gets the target last-k-elements to the front, but each individual segment is now backwards internally — so reversing each of the two segments separately fixes the internal order back to normal while leaving the segments in their new (rotated) positions.

**Time complexity:** O(n) — three reversal passes, each linear, so still O(n) total.

**Space complexity:** O(1) — all reversals happen in place on the original array.

## Walkthrough

For `nums = [8, 3, 0, -2, 6]` and `k = 7`, the implementation reduces `k` to `2`. Reversing the full array gives `[6, -2, 0, 3, 8]`. Reversing indices `0` through `1` gives `[-2, 6, 0, 3, 8]`. Reversing indices `2` through `4` leaves `nums` as `[-2, 6, 8, 3, 0]`. The method returns `None`.

## Common mistakes

- Reduce `k` modulo the array length before choosing the reversal boundaries.
- Pass `k - 1` as the inclusive end of the first segment and `k` as the start of the second.
- Swap elements on the original list so the caller sees the rotated order.

## Follow-ups

- *In place, O(1) space:* reverse the whole array, then reverse the first `k` and the rest separately, with `k` reduced modulo the length.
- *Cycle method:* move elements along gcd(n, k) cycles. It is also O(1) space but easier to get wrong.
