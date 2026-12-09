# 1470. Shuffle the Array

**Commonly asked at:** Amazon

Given an array `nums` of length `2n`, consisting of the pattern `[x1, x2, ..., xn, y1, y2, ..., yn]`, return the array in the shuffled form `[x1, y1, x2, y2, ..., xn, yn]`.

**Example 1:**
```
Input: nums = [2,5,1,3,4,7], n = 3
Output: [2,3,5,4,1,7]
Explanation: x = [2,5,1], y = [3,4,7], interleaved gives [2,3,5,4,1,7].
```

**Example 2:**
```
Input: nums = [1,2,3,4,4,3,2,1], n = 4
Output: [1,4,2,3,3,2,4,1]
```

**Example 3:**
```
Input: nums = [1,1,2,2], n = 2
Output: [1,2,1,2]
```

**Constraints:**
- 1 <= n <= 500
- nums.length == 2n
- 1 <= nums[i] <= 10^3

## Approach

The first half of `nums` (indices `0` to `n-1`) is the `x` sequence and the second half (indices `n` to `2n-1`) is the `y` sequence. The target interleaving just walks both halves in lockstep: for each `i` from 0 to `n-1`, append `nums[i]` then `nums[i + n]`.

No extra bookkeeping is needed — the two halves are already contiguous and in order, so a single pass building the output directly from both indices does the job.

**Time complexity:** O(n) — one pass building the 2n-length result.

**Space complexity:** O(n) for the output array (O(1) extra beyond that).

## Walkthrough

1. Use `nums = [8, 3, 6, 5, 2, 9]` and `n = 3`. The two halves are `[8, 3, 6]` and `[5, 2, 9]`.
2. At offset `0`, append `8` and `5`. At offset `1`, append `3` and `2`, giving `[8, 5, 3, 2]`.
3. At offset `2`, append `6` and `9`. The output is `[8, 5, 3, 2, 6, 9]`.

## Common mistakes

- Start the second half at index `n` and pair `nums[i]` with `nums[i + n]`.
- Append the first-half value before the second-half value for each offset.
- Stop after `n` pairs so the result contains exactly `2 * n` values.

## Follow-ups

- *Output index:* element `i` of the first half goes to `2i`, element `i` of the second half to `2i + 1`.
- *In place* is possible by packing two values per integer.
