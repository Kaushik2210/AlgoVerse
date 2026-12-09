# 560. Subarray Sum Equals K

**Commonly asked at:** Facebook, Amazon, Microsoft

You're given an integer array `nums` and an integer `k`. Return the number of contiguous subarrays whose sum equals `k`.

**Example 1:**
```
Input: nums = [1,1,1], k = 2
Output: 2
Explanation: [1,1] appears twice as a subarray summing to 2.
```

**Example 2:**
```
Input: nums = [1,2,3], k = 3
Output: 2
Explanation: [1,2] and [3] both sum to 3.
```

**Constraints:**
- 1 <= nums.length <= 2*10^4
- -1000 <= nums[i] <= 1000
- -10^7 <= k <= 10^7

## Approach

Because `nums` can contain negative numbers, a sliding window doesn't work here — shrinking the window doesn't reliably decrease the sum, so there's no monotonic relationship to exploit. This calls for prefix sums instead.

Let `prefix_sum[i]` be the sum of everything up to index `i`. The sum of any subarray `nums[j+1..i]` is `prefix_sum[i] - prefix_sum[j]`. That subarray sums to `k` exactly when `prefix_sum[i] - prefix_sum[j] == k`, i.e. `prefix_sum[j] == prefix_sum[i] - k`. So for every index `i`, the number of valid subarrays ending at `i` is just the number of earlier prefix sums equal to `prefix_sum[i] - k`.

Track a running prefix sum while walking the array once, and keep a hash map counting how many times each prefix sum value has occurred so far. At each step, look up `prefix_sum - k` in the map and add its count to the answer — that's the number of subarrays ending here that sum to `k`. Then record the current prefix sum in the map before moving on. Seed the map with `{0: 1}` up front, which is what correctly accounts for subarrays starting at index 0 (a prefix sum of exactly `k` needs a "sum of 0 before the array started" to subtract against).

In Python, use a lookup with a zero default that leaves the map unchanged when the requested prefix is absent. Only prefix sums that actually occurred need entries.

**Time complexity:** O(n) expected for a single pass with hash lookups.
**Space complexity:** O(P) for P distinct prefix sums, including the empty prefix.

## Walkthrough

For `nums = [1,-1,0,1]` and `k = 1`, start with one empty prefix of sum 0.

```text
value    current prefix    earlier prefix needed    new matches
1         1                 0                        1
-1        0                -1                        0
0         0                -1                        0
1         1                 0                        3
```

At the last element, there are three earlier prefixes of sum 0. They produce the suffixes `[1,-1,0,1]`, `[0,1]`, and `[1]`. Together with the first element by itself, that makes 4 subarrays.

## Common mistakes

- Count how often a prefix has appeared. Storing just one index loses valid starts.
- Query before inserting the current prefix. For `k = 0`, inserting first would include an empty subarray.

## Follow-ups

- *Non-negative numbers only:* a sliding window then works for "at most" counts.
- *Related prefix problems:* Contiguous Array maps 0 and 1 to minus one and plus one, and Subarray Sums Divisible by K counts equal prefix remainders.
