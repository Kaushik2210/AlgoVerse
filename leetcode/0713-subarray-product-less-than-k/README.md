# 713. Subarray Product Less Than K

**Commonly asked at:** Amazon, Facebook

Given an array of positive integers `nums` and an integer `k`, return the number of contiguous subarrays where the product of all the elements is strictly less than `k`.

**Example 1:**
```
Input: nums = [10,5,2,6], k = 100
Output: 8
Explanation: The 8 subarrays are [10], [5], [2], [6], [10,5], [5,2], [2,6], [5,2,6]. Note [10,5,2] is excluded since 10*5*2 = 100 is not < 100.
```

**Example 2:**
```
Input: nums = [1,2,3], k = 0
Output: 0
```

**Constraints:**
- 1 <= nums.length <= 3 * 10^4
- 1 <= nums[i] <= 1000
- 0 <= k <= 10^6

## Approach

Since every element is positive, the product of a window only moves in one direction as the window changes: growing the window (extending `right`) can only increase or keep the product the same, and shrinking it (advancing `left`) can only decrease it. That monotonic property is exactly what makes a sliding window work here.

Expand the window by multiplying in `nums[right]`. If the product is no longer strictly less than `k`, shrink from the left — dividing out `nums[left]` and advancing `left` — until it is again (or the window becomes empty). Handle `k <= 1` as an immediate 0 up front, since no positive product can ever be less than 1.

The neat trick for counting is that once the window `[left, right]` is valid, every subarray ending at `right` and starting anywhere from `left` to `right` is also valid, because removing values from the left cannot increase the product. So each `right` contributes `right - left + 1` new subarrays to the count — no need to enumerate them individually.

**Time complexity:** O(n) — `left` and `right` each advance at most n times total.

**Space complexity:** O(1) — just a running product and a couple of pointers.

## Walkthrough

Take `nums = [2, 3, 5, 2]` and `k = 15`. Multiply in the new value and shrink from the left while the product is at least `15`.

| Right | Valid window after shrinking | Product | New subarrays |
| --- | --- | --- | --- |
| 0 | `[2]` | 2 | 1 |
| 1 | `[2, 3]` | 6 | 2 |
| 2 | `[5]` | 5 | 1 |
| 3 | `[5, 2]` | 10 | 2 |

At index `2`, removing the first `2` leaves product `15`. Remove `3` too because the inequality is strict. The total is `6`.

## Common mistakes

- Shrink on `product >= k`, including equality.
- Count every valid suffix ending at the current index. The two additions at the last step are `[5, 2]` and `[2]`, each ending at index `3`.
- Handle `k <= 1` before scanning. All nonempty products are at least `1`.

## Follow-ups

- *Each right end* adds `right - left + 1` new valid subarrays after the window is shrunk.
- *`k <= 1`:* no subarray qualifies, since all values are positive integers.
