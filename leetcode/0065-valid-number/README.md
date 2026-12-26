# 65. Valid Number

Given a string, determine whether it represents a decimal number with an optional exponent. A sign may appear at the start or immediately after `e` or `E`. The exponent, when present, must be an integer.

For `"2e10"`, return `true`. For `"1e"`, return `false` because the exponent has no digits. For `".1"`, return `true`.

## Approach

Scan once while recording whether the current part has a digit, whether a decimal point has appeared, and whether the exponent has begun. A decimal point is allowed once and only before the exponent. An exponent is allowed once and only after a digit. Reset the digit flag at the exponent so the final check requires a digit in its integer part.

A sign is valid only at the start of the string or immediately after the exponent marker. Reject any other character.

**Time complexity:** O(n).

**Auxiliary space:** O(1).

## Walkthrough

For `"-3.5e+2"`, the leading sign is allowed. Digits before and after the decimal point set the digit flag. The exponent marker is valid because a digit has appeared, and resets the flag. The plus sign follows the exponent marker, so it is allowed. The final 2 restores the digit flag, and the method returns `true`.

## Common mistakes

- Require a digit before the exponent and another after it.
- Reject a decimal point in the exponent.
- Allow a leading or trailing decimal point only when the mantissa has at least one digit.
