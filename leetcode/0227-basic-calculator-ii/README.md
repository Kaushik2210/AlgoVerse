# 227. Basic Calculator II

**Commonly asked at:** Meta, Amazon

Given a string `s` representing an expression, evaluate it and return its value. The expression contains non-negative integers, `+`, `-`, `*`, `/` operators, and empty spaces. There are no parentheses, integer division truncates toward zero, and you may not use `eval`.

**Example 1:**
```
Input: s = "3+2*2"
Output: 7
```

**Example 2:**
```
Input: s = " 3/2 "
Output: 1
```

**Example 3:**
```
Input: s = " 3+5 / 2 "
Output: 5
```

**Constraints:**
- 1 <= s.length <= 3 * 10^5
- s consists of integers and operators ('+', '-', '*', '/') separated by some number of spaces
- s represents a valid expression
- All the integers in the expression are non-negative integers in the range [0, 2^31 - 1]
- The answer is guaranteed to fit in a 32-bit integer

## Approach

Multiplication and division bind more tightly than addition and subtraction. Keep two running values. The total holds the terms that are finished. The signed term holds the latest term, which can still change when a multiplication or division arrives.

Read one number at a time and apply the operator that preceded it. Addition and subtraction add the previous term to the total and start a new signed term. Multiplication and division update the current term immediately. After the last operand, add the remaining term to the total. Treating the end of the input as an extra operator flushes that operand even when the expression ends in spaces.

**Time complexity:** O(n) for a single pass through the expression.

**Space complexity:** O(1) auxiliary space.

## Walkthrough

Evaluate `"14-7/2*3+5"` by applying each operator as its right operand finishes.

```text
operand    operator applied    total    term
14         initial +               0      14
7          -                      14      -7
2          /                      14      -3
3          *                      14      -9
5          +                       5       5
```

Division truncates `-7 / 2` toward zero, producing `-3`. Multiplication gives a term of `-9`, which joins the total when the last `+` takes effect. Adding the final term gives `5 + 5 = 10`.

## Common mistakes

- Truncate toward zero when dividing a signed term. In Python, divide its magnitude and restore the sign. Java and C++ integer division already truncates toward zero.
- Apply the last pending operator at the end of the string, including when the input has trailing spaces.

## Follow-ups

- *Apply multiply and divide at once;* push additions and subtractions as signed numbers and sum them at the end.
- *Constant space:* keep only the last term and the running total.
- *Division:* truncate toward zero, which differs from floor division for negatives in some languages.
