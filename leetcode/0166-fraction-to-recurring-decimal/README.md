# 166. Fraction to Recurring Decimal

**Commonly asked at:** Google

You're given two integers `numerator` and `denominator` representing a fraction. Return the fraction as a string in decimal form. If the decimal part is repeating, wrap the repeating part in parentheses.

**Example 1:**
```
Input: numerator = 1, denominator = 2
Output: "0.5"
```

**Example 2:**
```
Input: numerator = 2, denominator = 1
Output: "2"
```

**Example 3:**
```
Input: numerator = 4, denominator = 333
Output: "0.(012)"
```

**Constraints:**
- -2^31 <= numerator, denominator <= 2^31 - 1
- denominator != 0

## Approach

This is basically simulating long division by hand and noticing when it starts looping. Long division on a repeating fraction like 1/3 produces the same remainder over and over (1 -> 10 -> 1 -> 10 -> ...), which is exactly why the digits repeat — once a remainder reappears, every digit from that point on will repeat too, in the same cycle.

So the plan: handle the sign up front (the result is negative if exactly one of numerator/denominator is negative), then work with absolute values to avoid sign headaches during division. Compute the integer part with plain division. If there's no remainder, that's the whole answer. Otherwise start building the fractional part: at each step, multiply the current remainder by 10 and divide by the denominator to get the next digit, then update the remainder. Keep a hash map from remainder value to the position in the fractional-part string where that remainder was first seen. If a remainder ever repeats, you know a cycle has started — insert a `(` at the position recorded for that remainder and close it with `)` at the end. If the remainder ever hits 0, division terminates cleanly with no repeat.

**Time complexity:** O(d) where d is the number of digits in the denominator's period, since a remainder can only take on `denominator` distinct values before one must repeat (pigeonhole), bounding the loop length.

**Space complexity:** O(d) for the map of remainder positions and the output string.

## Walkthrough

Convert `-1/28`. Record the minus sign, then use positive long division. The integer part is 0.

```text
remainder before step    digit    next remainder
1                        0        10
10                       3        16
16                       5        20
20                       7        4
4                        1        12
12                       4        8
8                        2        24
24                       8        16
```

Remainder 16 first appeared before the digit 5, so only `571428` repeats. The result is `"-0.03(571428)"`.

## Common mistakes

- Store the position of each remainder before writing its next digit. Recording it afterward shifts the opening parenthesis.
- Stop when the remainder reaches zero. There is no repeating part for a terminating fraction.

## Follow-ups

- *Map remainder to position:* the first repeated remainder marks where the repeating block starts.
- *Sign and zero:* handle a negative result and a zero numerator before long division.
