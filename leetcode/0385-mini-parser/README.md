# 385. Mini Parser

**Commonly asked at:** Amazon, Meta, Bloomberg, Airbnb

You're given a string `s` representing a serialized `NestedInteger` — either a single integer like `"324"`, or a nested list like `"[123,[456,[789]]]"`, where lists can contain integers and further nested lists, comma-separated, with no extra whitespace. Deserialize `s` back into the corresponding `NestedInteger`.

**Example 1:**
```
Input: s = "324"
Output: 324
Explanation: a single integer with no nesting.
```

**Example 2:**
```
Input: s = "[123,[456,[789]]]"
Output: [123,[456,[789]]]
Explanation: 123 sits alongside a list containing 456 and a further nested list containing 789.
```

**Constraints:**
- `1 <= s.length <= 5 * 10^4`
- `s` consists of digits, `[`, `-`, `,`, `]`
- `s` is well-formed and represents a valid `NestedInteger`

## Approach

This is the reverse of problem 341's flattening — instead of reading a `NestedInteger` tree, build one from a bracketed string. `[` and `]` are exactly a stack's push/pop signal for "one level deeper" / "one level back up."

If `s` doesn't start with `[`, it's just a bare integer — parse it directly and return.

The Python parser keeps a stack of the open lists. On `[`, push a new `NestedInteger`. When a digit or minus sign starts a number, remember its index. At a comma or closing bracket, convert the complete number token once and add it to the open list.

On `]`, also pop the completed list. Append it to the parent if one is still open. If the stack is empty, the completed list is the answer. Use the `NestedInteger` supplied by the judge.

**Time complexity:** O(n) for n characters.
**Space complexity:** O(d) for nesting depth d, excluding the constructed output and bounded integer tokens.

## Walkthrough

For `"[123,[456]]"`, open the outer list and read 123 at the first comma. Open the inner list. Its closing bracket first flushes 456, then attaches the finished inner list to the outer one. The final bracket returns the outer list, equivalent to `[123,[456]]`.

## Common mistakes

- Flush the pending number on both `,` and `]`.
- Keep the minus sign as part of the number text.
- A bare integer has no brackets and needs its own path.

## Follow-ups

- *Recursive version:* one function per list, advancing a shared index.
