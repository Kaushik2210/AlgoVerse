# 279. Perfect Squares

**Commonly asked at:** Amazon, Google

Given an integer `n`, return the least number of perfect square numbers (1, 4, 9, 16, ...) that sum to `n`.

**Example 1:**
```
Input: n = 12
Output: 3
Explanation: 12 = 4 + 4 + 4
```

**Example 2:**
```
Input: n = 13
Output: 2
Explanation: 13 = 4 + 9
```

**Constraints:**
- 1 <= n <= 10^4

## Approach

A bottom-up solution treats the squares as coin denominations and minimizes the number used for each sum. The solutions use number theory to decide the answer with a smaller search.

1. Use the integer square root to check for a one-square answer.
2. Lagrange's four-square theorem guarantees that four squares suffice. Legendre's three-square theorem says a positive integer needs four exactly when it has the form `4^a * (8b + 7)`. Divide out factors of four, then check the remainder modulo eight.
3. Try each possible first square. If the difference from `n` is also a square, return two. Otherwise three squares are sufficient, and the earlier checks have ruled out one and two.

**Time complexity:** O(sqrt(n)) checks. Python tests whether each remainder is a square. Java and C++ use two pointers on the square roots, increasing the smaller root when the sum is too small and decreasing the larger root when it is too large.
**Space complexity:** O(1) auxiliary variables.

## Walkthrough

For `n = 18`, the integer square root is 4, so it is not a square. The form test does not require four squares. Trying `a = 3` leaves `18 - 9 = 9`, another square. The answer is two, from `9 + 9`.

For `n = 28`, divide by four to get 7. Since `7 % 8 = 7`, the answer is four. One valid decomposition is `16 + 4 + 4 + 4`.

## Common mistakes

- Strip every factor of four before the modulo-eight test.
- Use an exact integer square check: compute the integer square root and square it again.
- A greedy pick of the largest square can use too many terms. For 18 it picks 16 first and needs three squares.

## Follow-ups

- *DP:* `dp[i] = 1 + min(dp[i - s])` over squares `s`, O(n * sqrt n).
- *Math:* every integer is a sum of at most four squares, and Legendre's three-square test decides the 4 case.
