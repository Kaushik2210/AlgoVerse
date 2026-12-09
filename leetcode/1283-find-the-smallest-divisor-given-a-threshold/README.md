# 1283. Find the Smallest Divisor Given a Threshold

**Commonly asked at:** Google

Given an array `nums` and an integer `threshold`, choose a positive integer `divisor` and divide every element of `nums` by it, rounding each result up to the nearest integer, then sum those rounded values. Find the smallest `divisor` such that this sum is <= `threshold`.

**Example 1:**
```
Input: nums = [1,2,5,9], threshold = 6
Output: 5
Explanation: With divisor 5: ceil(1/5)+ceil(2/5)+ceil(5/5)+ceil(9/5) = 1+1+1+2 = 5 <= 6.
Divisor 4 gives 1+1+2+3 = 7 > 6, so 5 is the smallest that works.
```

**Example 2:**
```
Input: nums = [44,22,33,11,1], threshold = 5
Output: 44
```

**Constraints:**
- 1 <= nums.length <= 5 * 10^4
- 1 <= nums[i] <= 10^6
- nums.length <= threshold <= 10^6

## Approach

The rounded sum never increases as the divisor grows. Binary search for the smallest feasible divisor. Python computes each rounded quotient with `(x + divisor - 1) // divisor`, keeping it exact and stopping the check as soon as the total exceeds the threshold.

The rounded sum is at least the unrounded sum, so the divisor must be at least the ceiling of `sum(nums) / threshold`. The largest input value is feasible because it gives one per element.

**Time complexity:** O(n log(max(nums) + 1)).
**Space complexity:** O(1) auxiliary space.

## Walkthrough

For `[2,5,9]` and threshold 6, the initial lower bound is `ceil(16 / 6) = 3` and the upper bound is 9. Divisors 6, 4, and 3 each meet the threshold, reducing the upper bound to 3. The rounded terms at 3 are `[1,2,3]` and the total is exactly 6. Divisor 2 would give 9, so 3 is the smallest feasible choice.

## Common mistakes

- Round each quotient up before adding. Rounding just the final total changes the predicate.
- Treat equality with the threshold as feasible.
- Keep a feasible midpoint in the search. It might be the smallest valid divisor.

## Follow-ups

- *Sum of ceilings* is monotone decreasing in the divisor.
- *Range:* 1 to the largest number.
