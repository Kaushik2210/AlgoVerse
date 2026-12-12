# 698. Partition to K Equal Sum Subsets

**Commonly asked at:** Facebook

Given an integer array `nums` and an integer `k`, return `true` if it's possible to divide the array into `k` non-empty subsets whose sums are all equal.

**Example 1:**
```
Input: nums = [4,3,2,3,5,2,1], k = 4
Output: true
Explanation: It's possible to divide it into 4 subsets (5), (1,4), (2,3), (2,3) with equal sums.
```

**Example 2:**
```
Input: nums = [1,2,3,4], k = 3
Output: false
```

**Constraints:**
- 1 <= k <= nums.length <= 16
- 1 <= nums[i] <= 10^4
- The frequency of each element is in the range [1, 4]

## Approach

First, check feasibility cheaply: the total sum must be divisible by `k` (otherwise equal subsets are impossible), and the target subset sum is `total / k`. Also, if any single element exceeds the target, it's immediately impossible.

From there this is a backtracking search: try placing each element into one of `k` buckets, each up to the target sum, using every element exactly once. Two pruning choices make this tractable even though it's exponential in the worst case:

**Sort descending first.** Placing large elements early fails fast — a bucket that can't fit a big number gets rejected sooner, pruning huge chunks of the search tree before wasting time on small numbers.

**Skip buckets with equivalent sums.** At a fixed recursion depth, buckets with the same sum have the same remaining capacity. Try one representative of each sum. If placement in an empty bucket fails, all remaining empty buckets are equivalent and the search can stop trying them.

Maintain a `buckets` array of size `k` and recurse over the sorted elements by index. At each step, take the next number and try each bucket:
- Skip if `buckets[i] + nums[idx] > target`.
- Skip a bucket sum already tried for this element. If a placement in an empty bucket fails, stop trying empty buckets.
- Add `nums[idx]` to `buckets[i]`, recurse to place the next number, and backtrack (remove it) if that path fails.

The recursion succeeds when every number has been placed. The bucket sums total `k * target` and each is at most `target`, so every bucket must reach `target` exactly.

The Java and C++ tabs use subset DP. For each used-stick or used-number mask, the remainder is the amount in the current group. Add an unused value only when it fits. A remainder of zero closes the group. The full mask is reachable exactly when all groups can be completed. This variant takes O(n × 2ⁿ) time and O(2ⁿ) auxiliary space.

**Time complexity:** Sorting takes O(n log n). For k >= 2, the search takes O(k^n) in the worst case. With one bucket, Python checks the total and returns without sorting or searching. For multiple buckets it sorts a copy, preserving the input order.

**Space complexity:** O(nk + n + k) as an upper bound for the per-call sets of tried sums, recursion stack, and buckets.

## Walkthrough

Use `nums = [2, 5, 4, 6, 3, 5, 2]` and `k = 3`. The total is `27`, so each bucket needs `9`. Sort the numbers into `[6, 5, 5, 4, 3, 2, 2]`.

1. Put `6` in the first bucket. Each `5` needs its own bucket because adding it to either occupied bucket would exceed `9`. The sums are `[6, 5, 5]`.
2. Put `4` in the second bucket and `3` in the first. The sums become `[9, 9, 5]`.
3. Place both `2`s in the third bucket, reaching `[9, 9, 9]`. The partition is `[6, 3]`, `[5, 4]`, and `[5, 2, 2]`, so the answer is `true`.

## Common mistakes

- Treat repeated values as separate elements. Both copies of `5` and both copies of `2` are required here.
- Restore the bucket's previous sum after a recursive branch fails.
- Scope the set of tried bucket sums to the current recursive call. Deeper calls have a different next element.

## Follow-ups

- *Bitmask DP:* `dp[mask]` is the sum modulo the target, checking whether every addition fits.
- *Backtracking* sorts numbers descending and prunes duplicate states.
