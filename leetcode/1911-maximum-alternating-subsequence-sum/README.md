# 1911. Maximum Alternating Subsequence Sum

**Commonly asked at:** Google, Meta

The alternating sum of a subsequence with elements `x0, x1, x2, ...` (in the order they appear) is `x0 - x1 + x2 - x3 + ...`. Given an integer array `nums`, return the maximum alternating sum of any subsequence of `nums` (the empty subsequence has alternating sum 0).

**Example 1:**
```
Input: nums = [4,2,5,3]
Output: 7
Explanation: The subsequence [4,2,5] has alternating sum 4 - 2 + 5 = 7, which is the largest possible.
```

**Example 2:**
```
Input: nums = [5,6,7,8]
Output: 8
Explanation: The best is to take a subsequence of just one element: [8].
```

**Example 3:**
```
Input: nums = [6,2,1,2,4,5]
Output: 10
Explanation: The subsequence [6,1,5] gives 6 - 1 + 5 = 10.
```

**Constraints:**
- 1 <= nums.length <= 10^5
- 1 <= nums[i] <= 10^5

## Approach

Track two running values based on the sign of the last chosen term. The names refer to the zero-based index of that term in the subsequence.

- `even` tracks the best sum ending with an added term, with a baseline of zero.
- `odd` tracks the best sum ending with a subtracted term, with a baseline of zero that allows a new subsequence to start.

For each number `x`, compute both transitions from the previous state values.

- `new_even = max(even, odd + x)` keeps the existing sum or adds `x` after a subtraction. The zero baseline in `odd` also lets `x` start a subsequence.
- `new_odd = max(odd, even - x)` keeps the existing sum or subtracts `x` after an addition.

Return `even`. All input values are positive, so dropping a final subtracted term from any subsequence improves its sum.

**Time complexity:** O(n) — one pass, constant work per element.

**Space complexity:** O(1) extra space — just the two running values.

## Walkthrough

```text
Input: nums = [7, 3, 8, 2, 6]
Output: 16
```

1. Start with `(even, odd) = (0, 0)`. Reading `7` gives `(7, 0)`. Reading `3` gives `(7, 4)` because `7 - 3 = 4`.
2. Reading `8` gives `(12, 4)` because `4 + 8 = 12`. Reading `2` gives `(12, 10)` because `12 - 2 = 10`.
3. Reading `6` gives `(16, 10)` because `10 + 6 = 16`. Return `even`. The subsequence `[7, 3, 8, 2, 6]` attains that sum.

## Common mistakes

- Keep the input order and assign signs according to the positions in the selected subsequence.
- Include the old value of each state in its maximum so the current number can be skipped.
- Compute both transitions using the state values from before the current number.

## Follow-ups

- *Two running values:* best sum ending with an added element, and ending with a subtracted element.
- *Greedy view:* the sum of every rise between consecutive values, plus the first value if needed.
