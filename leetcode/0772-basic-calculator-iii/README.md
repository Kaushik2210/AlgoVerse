# 772. Basic Calculator III

**Commonly asked at:** Google, Meta

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

You're given a string `s` representing an expression that can contain integers, `+`, `-`, `*`, `/`, and parentheses `(` `)`. Implement a basic calculator to evaluate it and return the result. Integer division should truncate toward zero, and it's assumed the expression is always valid.

**Example 1:**
```
Input: s = "1+1"
Output: 2
```

**Example 2:**
```
Input: s = "6-4/2"
Output: 4
```

**Example 3:**
```
Input: s = "2*(5+5*2)/3+(6/2+8)"
Output: 21
```

**Constraints:**
- 1 <= s.length <= 10^4
- `s` consists of digits, `'+'`, `'-'`, `'*'`, `'/'`, `'('`, `')'`, and spaces
- The expression is a valid one

## Approach

The Python solution keeps a running total of completed additive terms and a separate current term. Addition and subtraction move the old term into the total and start a new term. Multiplication and division fold the next value into the current term, which preserves operator precedence. Each operation is applied when the following operator, closing parenthesis, or end of input completes its operand.

An opening parenthesis saves the outer total, term, and operator on an explicit stack and starts a fresh inner calculation. A closing parenthesis completes that inner calculation, restores the saved frame, and uses the inner result as the outer operand.

**Time complexity:** O(n), where n is the expression length.

**Space complexity:** O(d) for Python's saved frames, where d is the maximum nesting depth.

## Walkthrough

Evaluate `12+3*(8-(2+1))+(1-8)/3`.

1. The innermost group `2+1` gives `3`. The enclosing group becomes `8-3 = 5`.
2. After restoring the outer frame, multiply its current term `3` by `5`. The completed additive total is `12` and the current term is `15`.
3. The group `1-8` gives `-7`. Dividing by `3` truncates toward zero, leaving `-2` as the final term. Add it to `12 + 15` to get `25`.

## Common mistakes

- Apply multiplication and division to the current term. Earlier additive terms are already represented by the total.
- Divide the magnitudes and then restore the sign. For example, `7/(2-5)` evaluates to `-2`.
- Save the pending outer operator before entering parentheses. The saved operator determines how to combine the inner result with the outer term.

## Follow-ups

- *Recursion:* treat a parenthesized group as a single number evaluated by a recursive call.
- *Or two stacks:* one for numbers and one for operators, with operator precedence.
