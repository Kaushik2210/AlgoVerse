# 343. Integer Break

**Commonly asked at:** Amazon

Given an integer `n`, break it into the sum of at least two positive integers and maximize the product of those integers. Return the maximum product you can get.

**Example 1:**
```
Input: n = 2
Output: 1
Explanation: 2 = 1 + 1, 1 * 1 = 1
```

**Example 2:**
```
Input: n = 10
Output: 36
Explanation: 10 = 3 + 3 + 4, 3 * 3 * 4 = 36
```

**Constraints:**
- 2 <= n <= 58

## Approach

A dynamic programming solution tries each possible first part and chooses whether to split the remainder. The Python solution uses the following integer argument to avoid those repeated choices.

- Split any part `x >= 5` into `3` and `x - 3`, since `3 * (x - 3) > x`.
- When `n >= 4`, a part of one can be absorbed into another part if at least three parts remain before merging. If the split is only `1 + (n - 1)`, replacing it with `2 + (n - 2)` improves the product.
- Replace `4` with `2 + 2` without changing the product. Then replace any three twos with two threes, increasing the product from `8` to `9` at the same sum.

This leaves as many threes as possible with zero, one, or two twos. With remainder one after division by three, replace one three and the leftover one with two twos.

**Time complexity:** O(log n) integer multiplications for exponentiation. The output itself has O(n) bits.
**Space complexity:** O(1) integer variables, with no DP table.

## Walkthrough

For `n = 8`, the quotient and remainder of dividing by three are `2` and `2`. Keep both threes and the remaining two. The product is `3 * 3 * 2 = 18`.

For `n = 10`, a remainder of one means the last `3 + 1` becomes `2 + 2`, yielding `3 * 3 * 2 * 2 = 36`.

## Common mistakes

- Split even the small inputs. The answers for `2` and `3` are `1` and `2`.
- When the remainder is one, use one fewer three and a factor of four.

## Follow-ups

- *Math:* split into as many 3s as possible, using a 2 or two 2s when the remainder requires it.
- *DP alternative:* `dp[n] = max(i * (n - i), i * dp[n - i])`.
