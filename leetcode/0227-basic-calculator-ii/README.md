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

Without parentheses, the only thing that complicates a left-to-right scan is operator precedence: `*` and `/` bind tighter than `+` and `-`. The trick is to resolve the high-precedence operators immediately when encountered, so that by the time everything's been scanned, all that's left is a sequence of numbers to add and subtract — which can just be summed.

Walk the string tracking the current number being built (digits accumulate into it) and the operator that preceded it (starting with an implicit `+`). Whenever the next non-digit, non-space character is hit (or the string ends), the just-finished number needs to be applied to a running stack based on what the *previous* operator was:
- `+` → push the number as-is.
- `-` → push the negated number (this converts subtraction into "adding a negative," so the final total is just a sum).
- `*` or `/` → pop the last value off the stack, combine it with the current number, and push the result back — this resolves the higher-precedence operation immediately rather than deferring it, which is exactly what enforces precedence without needing a full expression-tree parser.

At the end, summing the stack gives the answer. Python compresses that stack into two values. `total` holds all finished terms and `term` holds the latest signed term, which can still change under multiplication or division. Applying `+` or `-` adds the previous term to the total and begins a new term. Applying `*` or `/` updates the term in place. A final operator supplied by the iterator flushes the last operand without copying the string.

**Time complexity:** O(n) for a single pass through the expression.

**Space complexity:** O(1) auxiliary space in Python. The stack-based versions can hold O(n) terms.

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

- Truncate toward zero when dividing a signed term. Divide its magnitude using integer division, then restore the sign.
- Apply the last pending operator at the end of the string, including when the input has trailing spaces.

## Follow-ups

- *Apply multiply and divide at once;* push additions and subtractions as signed numbers and sum them at the end.
- *Constant space:* keep only the last term and the running total.
- *Division:* truncate toward zero, which differs from floor division for negatives in some languages.
