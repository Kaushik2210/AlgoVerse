# 69. Sqrt(x)

**Commonly asked at:** Bloomberg, Adobe

Given a non-negative integer `x`, return the square root of `x` rounded **down** to the nearest integer. The result should be an integer — no built-in exponent or square root functions like `x ** 0.5` are allowed.

**Example 1:**
```
Input: x = 4
Output: 2
```

**Example 2:**
```
Input: x = 8
Output: 2
Explanation: sqrt(8) = 2.828..., truncated to 2.
```

**Constraints:**
- 0 <= x <= 2^31 - 1

## Approach

Use integer Newton iteration. Start at a power of two above the square root, using roughly half the input's bit length. Improve the estimate by averaging it with `x // estimate` and rounding down.

An estimate above the floor root decreases. For positive estimates at or above that root, the average stays at least as large as the floor root. When the update would stay constant or increase, the current estimate is the floor root.

**Time complexity:** O(log log x) iterations with the bit-length starting bound under the usual unit-cost arithmetic model.
**Space complexity:** O(1) auxiliary integers.

## Walkthrough

For x = 27, start at 8. The integer updates give 5 from `(8 + 3) // 2`, then 5 from `(5 + 5) // 2`. Return 5, since `25 <= 27 < 36`.

## Common mistakes

- Handle zero before dividing by an estimate.
- Stop as soon as the next estimate does not decrease. Some inputs would otherwise oscillate between two values.
- Use integer division to keep the result exact.

## Follow-ups

- *Overflow-safe test:* compare `mid <= x // mid` instead of `mid * mid <= x`.
- *Faster convergence:* Newton's method `r = (r + x / r) / 2` reaches the answer in a handful of steps.
