# 1058. Confusing Number II

**Commonly asked at:** Google

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

A confusing number is one that, when rotated 180 degrees, becomes a *different* valid number (using only the digits 0, 1, 6, 8, 9, which map to 0, 1, 9, 8, 6 respectively; any other digit makes a number invalid to rotate at all). Given an integer `n`, return how many confusing numbers there are in the range `[1, n]`.

**Example 1:**
```
Input: n = 20
Output: 6
Explanation: The confusing numbers are 6, 9, 10, 16, 18, 19.
```

**Example 2:**
```
Input: n = 100
Output: 19
```

**Constraints:**
- 1 <= n <= 10^9

## Approach

Checking every number from 1 to `n` for the confusing property doesn't work here — `n` can be up to 10^9, far too many to scan. But like problem 1291 (sequential digits), the *valid candidates* are sparse: a number can only possibly be confusing if every digit in it is one of 0, 1, 6, 8, 9 — everything else is instantly disqualified. So instead of scanning the whole range, **generate only numbers built from those five digits directly**, via backtracking, and check each one against `n` and against the confusing condition.

Build candidates digit by digit starting from nothing: at each step, try appending each of the five valid digits (skipping a leading 0, since that would either change the number's length or just re-produce 0 itself) to the current partial number. If appending would exceed `n`, stop extending that branch — since digits are only ever appended (never removed), any deeper extension would be even larger. If the current partial number (once non-zero) is itself a fully valid candidate in range, check whether it's confusing: build its rotation by peeling digits off the end and reassembling them in reverse order with the rotation mapping applied (same technique as problem 1056), then compare to the original — if they differ, count it. Recurse to extend the current number with one more digit regardless (a number and its extensions are independent checks; a valid 2-digit number doesn't block checking its 3-digit extensions).

The search visits at most `5^d - 1` positive candidates for a bound with `d` digits. The upper bound can prune whole branches of that search.

**Time complexity:** O(d × 5^d) for up to O(5^d) candidates and up to O(d) digit work per rotation, where d is the number of digits in n.

**Space complexity:** O(d) for the recursion depth.

## Walkthrough

Set `n = 18`. The single-digit candidates `1`, `6`, `8`, and `9` contribute `6` and `9`, which rotate to each other. Extending prefix `1` produces `10`, `11`, `16`, and `18` within the bound. These rotate to `1`, `11`, `91`, and `81`, so `10`, `16`, and `18` add three more. Every extension of `6`, `8`, or `9` exceeds `18`. The output is `5`.

## Common mistakes

- Apply the upper bound to the original candidate. `18` counts even though its rotation is `81`.
- Check each positive prefix as a candidate as soon as it is built. Counting only leaves would miss valid numbers such as `6`.

## Follow-ups

- *Backtracking with digits from `{0, 1, 6, 8, 9}`:* count numbers up to `n` whose rotation differs from the original.
- *Do not enumerate every integer;* the digit restriction prunes heavily.
