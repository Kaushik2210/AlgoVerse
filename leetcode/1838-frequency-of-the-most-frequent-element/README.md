# 1838. Frequency of the Most Frequent Element

**Commonly asked at:** Amazon

You're given an integer array `nums` and an integer `k`. In one operation you can choose an index of `nums` and increment its value by 1. Return the maximum possible frequency of an element after performing at most `k` operations.

**Example 1:**
```
Input: nums = [1,2,4], k = 5
Output: 3
Explanation: Increment the first element three times and the second element two times to make [4,4,4]. 3+2 = 5 operations, giving frequency 3.
```

**Example 2:**
```
Input: nums = [1,4,8,13], k = 5
Output: 2
Explanation: Turn [1] into [4] (3 ops, matching 4), or [8] into [13] (5 ops, matching 13). Either way, frequency 2.
```

**Constraints:**
- 1 <= nums.length <= 10^5
- 1 <= nums[i] <= 10^5
- 1 <= k <= 10^5

## Approach

Since we can only increment (never decrement), the cheapest way to make a group of numbers equal is to raise every one of them up to the value of the **largest** number in the group. So sort `nums` first — then any contiguous window in the sorted array becomes a candidate group, and the cost to equalize a window `[left, right]` is `nums[right] * windowLength - sum(window)`, i.e. how far every element in the window is from the window's max, summed up.

That cost never decreases as the window widens (both because more elements need raising and because the target ceiling can only increase), so it's monotonic — a textbook variable-size sliding window. Expand with `right`, adding to a running window sum; whenever the cost of equalizing the current window exceeds `k`, shrink from the left until it's affordable again. At each valid state, the window length is a candidate for the answer.

**Time complexity:** O(n log n) — dominated by the sort; the sliding window itself is O(n).

**Space complexity:** O(1) extra (beyond the sort, which may use O(log n) or O(n) depending on the implementation) — just a running sum and pointers.

## Walkthrough

```text
Input: nums = [8, 2, 6, 4, 4], k = 5
Output: 3
```

1. Sort to get `[2, 4, 4, 6, 8]`. The windows ending at the first three positions have sizes `1, 2, 3`, with costs `0, 2, 2`.
2. Adding `6` gives a cost of `6 * 4 - 16 = 8`. Drop `2` to get `[4, 4, 6]` at cost `4`. The best length is still `3`.
3. Adding `8` raises the cost to `10`. Dropping one `4` leaves a cost of `6`, so drop the other `4` as well. The remaining window `[6, 8]` costs `2` and has length `2`.

## Common mistakes

- Sort the array before forming windows and use the rightmost value as the target.
- Subtract each departing value from the running sum and keep shrinking while the cost exceeds `k`.
- Accept a window whose cost equals `k` and update the best length after shrinking.
