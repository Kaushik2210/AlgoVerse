# 415. Add Strings

**Commonly asked at:** Amazon, Facebook

You're given two non-negative integers `num1` and `num2` represented as strings. Return their sum, also as a string. You cannot use any built-in library for handling big integers, and you cannot convert the inputs directly to integers.

**Example 1:**
```
Input: num1 = "11", num2 = "123"
Output: "134"
```

**Example 2:**
```
Input: num1 = "456", num2 = "77"
Output: "533"
```

**Example 3:**
```
Input: num1 = "0", num2 = "0"
Output: "0"
```

**Constraints:**
- 1 <= num1.length, num2.length <= 10^4
- `num1` and `num2` consist only of digits, with no leading zeros (except the number "0" itself)

## Approach

This is just elementary-school addition done by hand, since we can't rely on a built-in big-integer conversion.

Walk both strings from the rightmost digit toward the front using two pointers, since that's the order digits are actually added in. At each step, pull the current digit from each string (treating a pointer that's run past its string's start as contributing 0), add them together along with any carry from the previous step, append `sum % 10` to the result, and carry `sum // 10` into the next step. Keep going until both pointers have exhausted their strings and there's no carry left. Since digits were produced from least significant to most significant, reverse the accumulated result at the end.

**Time complexity:** O(max(n, m)) where n and m are the lengths of `num1` and `num2`.

**Python space complexity:** O(max(n, m)) for the result and its byte buffer. Python stores one ASCII byte per digit while building the answer, reverses that buffer in place, then decodes it as text.

## Walkthrough

Add `"995"` and `"7"`. Work from the ones digit toward the left and collect digits in reverse order.

```text
digits plus incoming carry    total    write    next carry
5 + 7 + 0                      12       2        1
9 + 0 + 1                      10       0        1
9 + 0 + 1                      10       0        1
0 + 0 + 1                       1       1        0
```

The collected digits are `[2,0,0,1]`. Reverse them to return `"1002"`.

## Common mistakes

- Use zero for a missing digit after the shorter input ends.
- Continue while a carry remains. Stopping as soon as both input strings are exhausted would lose the leading 1.

## Follow-ups

- *No padding needed:* iterate indices from the right and treat a missing digit as 0.
- *Final carry:* add a leading 1 if one remains after the loop.
