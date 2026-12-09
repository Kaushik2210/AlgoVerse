# 494. Target Sum

**Commonly asked at:** Amazon, Facebook

You're given an integer array `nums` and an integer `target`. Assign a `+` or `-` sign in front of each number, then sum them all up. Return the number of different ways you can assign the signs so the resulting sum equals `target`.

**Example 1:**
```
Input: nums = [1,1,1,1,1], target = 3
Output: 5
Explanation: -1+1+1+1+1 = 3, +1-1+1+1+1 = 3, +1+1-1+1+1 = 3, +1+1+1-1+1 = 3, +1+1+1+1-1 = 3
```

**Example 2:**
```
Input: nums = [1], target = 1
Output: 1
```

**Constraints:**
- 1 <= nums.length <= 20
- 0 <= nums[i] <= 1000
- 0 <= sum(nums) <= 1000
- -1000 <= target <= 1000

## Approach

The brute-force way tries all 2^n sign assignments — fine for small n but exponential. The trick is to notice this is secretly subset-sum in disguise: split the numbers into two groups, the ones assigned `+` (call their sum `P`) and the ones assigned `-` (call their sum `N`). Then `P - N = target`, and also `P + N = sum(nums)` (every number lands in exactly one group). Adding those two equations: `2P = target + sum(nums)`, so `P = (target + sum(nums)) / 2`.

Counting positive-sign subsets or negative-sign subsets gives the same answer: choosing one uniquely fixes the other. Python tracks the group with the smaller required sum, goal = (total - abs(target)) // 2. Reject targets outside [-total, total] or with the wrong parity before allocating the table.

Set dp[0] to 1 for the empty subset. For each number, update dp[sum] by adding dp[sum - num], scanning down from goal so each index in the input is used at most once. Return dp[goal].

**Python time complexity:** O(n * (goal + 1)), with goal at most half the total.
**Python space complexity:** O(goal + 1).

## Walkthrough

Take nums = [0,1,2] and target = 1. The total is 3, and the smaller group is the negative-sign group with sum 1.

    processed    sum 0    sum 1
    none             1        0
    0                2        0
    0,1              2        2
    0,1,2            2        2

Both +0 - 1 + 2 and -0 - 1 + 2 reach 1. Processing zero doubles the counts because both choices have the same numerical effect.

## Common mistakes

- Keep zeroes in the DP. Dropping them loses distinct sign assignments.
- Iterate sums downward for each number. An upward scan could reuse the current array element more than once.

## Follow-ups

- *Reduction:* with total `S`, the positive group must sum to `(S + target) / 2`. If that is negative or not an integer, there is no answer.
- *Then count subsets* with a 1D DP, iterating sums downward.
