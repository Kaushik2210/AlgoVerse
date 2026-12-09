# 29. Divide Two Integers

**Commonly asked at:** Amazon

Divide two integers `dividend` and `divisor` without using multiplication, division, or the mod operator, and return the quotient after truncating toward zero. Assume a 32-bit signed integer environment: if the result overflows that range, return `2^31 - 1`.

**Example 1:**
```
Input: dividend = 10, divisor = 3
Output: 3
Explanation: 10/3 = 3.33333.. which is truncated to 3.
```

**Example 2:**
```
Input: dividend = 7, divisor = -3
Output: -2
Explanation: 7/-3 = -2.33333.. which is truncated to -2.
```

**Constraints:**
- -2^31 <= dividend, divisor <= 2^31 - 1
- divisor != 0

## Approach

Without multiply/divide/mod, the only tool left is addition and bit shifts, so this comes down to repeated subtraction — but naive repeated subtraction (subtract the divisor one at a time) is way too slow for values near 2^31. Speed it up with the standard trick: subtract the *largest* multiple of the divisor that still fits, using doubling.

In Python, work with absolute values and save the sign separately. The difference between their bit lengths gives the highest shift worth testing. For each shift in descending order, subtract the shifted divisor if it fits. That sets the corresponding bit of the quotient. After considering a place, the remainder is too small to use another chunk of that size, so each shift is visited once.

Apply the sign after the magnitude calculation to truncate toward zero. Clamp the result to the signed 32-bit range. In particular, `-2^31 / -1` must return `2^31 - 1`.

**Time complexity:** O(log(|dividend| + 1)) shift checks.
**Space complexity:** O(1) auxiliary integers under the fixed-width input bounds.

## Walkthrough

For `dividend = -29` and `divisor = 4`, the magnitude is 29. Testing shifts 2, 1, and 0 accepts chunks 16, 8, and 4. The quotient bits contribute 4, 2, and 1. The remainder is 1 and the quotient magnitude is 7. Applying the sign gives `-7`.

## Common mistakes

- Track the multiple alongside the chunk so subtracting 16 contributes 4 to the quotient in this example.
- Apply the sign after the magnitude loop to truncate toward zero.
- Handle the minimum 32-bit integer divided by -1 with the maximum 32-bit result.

## Follow-ups

- *Subtract shifted divisors:* double the divisor until it exceeds the dividend, then subtract and continue.
- *Overflow case:* the minimum 32-bit value divided by -1 must clamp to the maximum.
