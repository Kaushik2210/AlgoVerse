# 878. Nth Magical Number

**Commonly asked at:** Google

A positive integer is magical if it's divisible by either `a` or `b`. Given `n`, `a`, and `b`, return the `n`-th magical number, modulo `10^9 + 7`.

**Example 1:**
```
Input: n = 1, a = 2, b = 3
Output: 2
Explanation: The magical numbers are 2, 3, 4, 6, 8, 9, ... The 1st is 2.
```

**Example 2:**
```
Input: n = 4, a = 2, b = 3
Output: 6
Explanation: The magical numbers are 2, 3, 4, 6, 8, 9, ... The 4th is 6.
```

**Constraints:**
- 1 <= n <= 10^9
- 2 <= a, b <= 4 * 10^4

## Approach

This is a two-divisor special case of "Ugly Number III" — same inclusion-exclusion counting, same binary-search-the-answer structure, just simpler with only one pairwise LCM term to worry about.

For any value `x`, the count of magical numbers <= `x` is `x/a + x/b - x/lcm(a,b)` (multiples of `a`, plus multiples of `b`, minus the double-counted multiples of both). This count is monotonically non-decreasing in `x`, so binary search for the smallest `x` where the count reaches `n` — that `x` is guaranteed to be a genuine multiple of `a` or `b` (the count only ever increases exactly at such values), so it's the answer before taking the modulus.

The search range: `lo = 1`, and `hi = n * min(a, b)` is a safe upper bound since the sparser of the two sequences alone reaches its `n`-th multiple by then (and combining with the other sequence only gets to `n` magical numbers sooner). Take the final answer modulo `10^9 + 7` only at the very end — never take it mid-search, since the binary search needs the true, unreduced ordering to converge correctly.

**Time complexity:** O(log(n * min(a,b))) for the binary search, each step O(1) after computing `lcm(a,b)` once up front.

**Space complexity:** O(1) extra space.

## Walkthrough

Find the fifth number divisible by 2 or 4. Their least common multiple is 4, so each multiple of 4 would be counted twice without the subtraction.

```text
threshold    multiples of 2    multiples of 4    overlap    unique count
5            2                 1                 1          2
8            4                 2                 2          4
9            4                 2                 2          4
10           5                 2                 2          5
```

Starting from `[1,10]`, the binary search checks 5, 8, and 9. Each is too small, so it converges to 10, the first threshold with five magical numbers.

## Common mistakes

- Subtract multiples of the least common multiple once. This is essential when one divisor is a multiple of the other.
- Apply the modulus after the search. Reducing candidates early breaks the ordering that binary search needs.

## Follow-ups

- *Count multiples at most `x`:* `x // a + x // b - x // lcm(a, b)`.
- *Binary search* the smallest `x` whose count reaches `n`.
