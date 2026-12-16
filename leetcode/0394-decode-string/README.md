# 394. Decode String

**Commonly asked at:** Amazon, Meta, Google

Given an encoded string, return its decoded string. The encoding rule is `k[encoded_string]`, meaning the `encoded_string` inside the square brackets is repeated exactly `k` times. `k` is guaranteed to be a positive integer. Encodings can nest, e.g. `2[a2[bc]]` means "repeat `a2[bc]` twice", i.e. `abcbcabcbc`. Assume the input is always valid: no extra spaces, brackets are well-formed, and digits only appear for repeat counts (never as literal digits in the string).

**Example 1:**
```
Input: s = "3[a]2[bc]"
Output: "aaabcbc"
```

**Example 2:**
```
Input: s = "3[a2[c]]"
Output: "accaccacc"
```

**Example 3:**
```
Input: s = "2[abc]3[cd]ef"
Output: "abcabccdcdcdef"
```

**Constraints:**
- 1 <= s.length <= 30
- s consists of lowercase English letters, digits, and square brackets '[]'
- s is guaranteed to be a valid input
- All the integers in s are in the range [1, 300]

## Approach

Use a stack of frames for open brackets. Each frame keeps a list of fragments for the containing level and the repeat count for the child. Append literals to the current list. On a closing bracket, join the child's fragments once, repeat the completed string, and append it to its parent. This avoids rebuilding a growing prefix on every literal.

Java and C++ keep the unfinished parent buffer on the stack. When the closing bracket arrives, they continue appending to that buffer, avoiding a full copy of the prefix at each bracket.

**Time complexity:** O(n + W) for input length n and W characters copied by joins and repeats, including intermediate expansions.
**Space complexity:** O(n + W) as an upper bound on active frames and decoded fragments.

## Walkthrough

For `"3[a2[c]]"`, start an outer frame with repeat count three. Save the literal `a` and open an inner frame for two copies of `c`. Close it and append `cc` to the parent fragments. The next close joins `a` and `cc`, then repeats `acc` three times to produce `"accaccacc"`.

## Common mistakes

- Build multi-digit repeat counts before entering their bracket.
- Save the parent fragment list as well as the count so a nested fragment attaches in the correct sequence.
- Joining fragments avoids repeated prefix copies, but nested expansions still have a cost.

## Follow-ups

- *Recursive version:* each `[` starts a recursive call that returns its decoded piece, which reads naturally for nested input.
- *Only the decoded length:* track a count instead of the text, so `3[ab]` contributes `3 * 2` without building the string.
