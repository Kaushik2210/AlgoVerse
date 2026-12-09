# 50. Pow(x, n)

**Commonly asked at:** LinkedIn, Meta

Implement `pow(x, n)`, which computes `x` raised to the power `n` (i.e. `x^n`). `n` can be negative or zero.

**Example 1:**
```
Input: x = 2.00000, n = 10
Output: 1024.00000
```

**Example 2:**
```
Input: x = 2.10000, n = 3
Output: 9.26100
```

**Example 3:**
```
Input: x = 2.00000, n = -2
Output: 0.25000
Explanation: 2^-2 = 1/2^2 = 1/4 = 0.25
```

**Constraints:**
- -100.0 < x < 100.0
- -2^31 <= n <= 2^31 - 1
- n is an integer
- Either x is not zero or n > 0
- -10^4 <= x^n <= 10^4

## Approach

Multiplying `x` by itself `n` times one at a time is O(n), which is far too slow for `n` near 2^31. Fast exponentiation ("exponentiation by squaring") gets this down to O(log n) by exploiting that `x^n = (x^(n/2))^2` when `n` is even, and `x^n = x * (x^(n-1))` (or equivalently `x * (x^((n-1)/2))^2`) when `n` is odd.

Handle negative `n` by replacing `x` with `1 / x` before computing the result for `abs(n)` — watch out for `n = INT_MIN`, whose absolute value doesn't fit in a 32-bit int, so widen to a 64-bit type (or in Python just let it be, since ints don't overflow) before negating.

Iteratively: keep a running `result` (starting at 1) and a running `base` (starting at `x`). Walk through the bits of `n`: whenever the current bit is 1, multiply `result` by the current `base`; then square `base` and shift to the next bit, regardless of whether that bit was set. This is the same doubling idea as binary exponentiation done bottom-up instead of recursively, and it avoids the recursion-depth concern entirely.

**Time complexity:** O(log n) — the base is squared once per bit of `n`.

**Space complexity:** O(1) with the iterative version (a recursive version would be O(log n) for the call stack).

## Walkthrough

Calculate `myPow(4.0, -3)`. The method takes the reciprocal first, so `base = 0.25`, `n = 3`, and `result = 1.0`.

The low bit of 3 is set, so `result` becomes `0.25`. Squaring the base gives `0.0625` and shifting the exponent gives 1. This bit is also set, so multiplying by the current base gives `0.015625`. The next shift makes `n = 0`, and the method returns `0.015625`.

## Common mistakes

- Convert a negative exponent to its magnitude before entering the bit loop and start with the reciprocal base.
- Square the base on every iteration, including iterations whose exponent bit is zero.
- Start the accumulator at 1.0 so an exponent of zero returns the multiplicative identity.

## Follow-ups

- *Fast exponentiation:* square the base and halve the exponent, multiplying into the result on odd bits.
- *Negative exponent:* invert the base. Use a wider integer for `n`, since negating the minimum 32-bit value overflows.
