# 66. Plus One

An array of decimal digits represents a non-negative integer, with the most significant digit first. Return the digits of that integer after adding one.

For `[1, 2, 3]`, return `[1, 2, 4]`. For `[9, 9]`, return `[1, 0, 0]`.

## Approach

Copy the input, then move from right to left. If a digit is below 9, increment it and return. Otherwise, replace it with 0 and carry one to the next digit. If every digit was 9, prepend 1 to the resulting zeros.

The input remains unchanged, so the caller can reuse it.

**Time complexity:** O(n), including the copy.

**Space complexity:** O(n) for the returned digits.

## Walkthrough

For `[1, 9, 9]`, the last 9 becomes 0 and carries one. The next 9 also becomes 0. Increment the remaining 1 to 2 and return `[2, 0, 0]`.

## Common mistakes

- Propagate the carry through every trailing 9.
- Add a new leading digit when every input digit is 9.
- Stop as soon as a digit below 9 is incremented.
