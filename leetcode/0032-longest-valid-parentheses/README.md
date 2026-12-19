# 32. Longest Valid Parentheses

Given a string containing only `(` and `)`, return the length of its longest contiguous, well-formed parentheses substring.

For `s = ")()())"`, the longest valid substring is `()()`, so the answer is 4. For `s = "(()"`, the answer is 2. An empty string has answer 0.

## Approach

Keep a stack of unmatched opening indices. Put -1 on the stack first as the boundary before the string. When an opening parenthesis arrives, push its index. For a closing parenthesis, pop once. If the stack becomes empty, the closing parenthesis cannot match, so make its index the new boundary. Otherwise, the valid suffix ends at the current index and starts just after the stack's top. Update the best length.

**Time complexity:** O(n), since each index enters and leaves the stack at most once.

**Space complexity:** O(n) for the stack.

## Walkthrough

For `")()())"`, index 0 becomes the boundary. Indices 1 and 2 form `()`, giving length 2. Indices 3 and 4 extend the valid suffix to `()()`, giving length 4. Index 5 has no matching opening parenthesis, so it becomes the next boundary. The answer is 4.

## Common mistakes

- Reset the boundary when an unmatched closing parenthesis empties the stack.
- Measure a contiguous suffix using the index below the matched opening, rather than counting all matched pairs.
- Keep unmatched opening indices on the stack so they limit later suffixes.
