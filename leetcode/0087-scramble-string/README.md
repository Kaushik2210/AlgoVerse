# 87. Scramble String

**Commonly asked at:** Google

We can scramble a string `s` to get a string `t` using the following algorithm:
1. If the length of the string is 1, stop.
2. If the length of the string is > 1, do the following:
   - Split the string into two non-empty substrings at a random index, i.e., if the string is `s`, divide it to `x` and `y` where `s = x + y`.
   - Randomly decide to swap the two substrings or to keep them in the same order, i.e., after this step, `s` may become `s = x + y` or `s = y + x`.
   - Apply step 1 recursively on each of the two substrings `x` and `y`.

Given two strings `s1` and `s2` of the same length, return `true` if `s2` is a scrambled string of `s1`, otherwise, return `false`.

**Example 1:**
```
Input: s1 = "great", s2 = "rgeat"
Output: true
Explanation: One possible scenario is:
"great" --> "gr/eat" --> "rg/eat" (swap the two substrings) --> "rg/eat" --> "rg/eat" --> "rgeat"
```

**Example 2:**
```
Input: s1 = "abcde", s2 = "caebd"
Output: false
```

**Constraints:**
- s1.length == s2.length
- 1 <= s1.length <= 30
- s1 and s2 consist of lowercase English letters.

## Approach

Scrambling can change the order of blocks, but it preserves the characters in each matched block. Precompute character prefix counts for both strings so you can reject a pair of spans with different letter counts.

Memoize a state as the start in each string and the shared length. Equal spans succeed immediately. For each split of the first span into lengths `left` and `right`, try two arrangements:

- Match the left block to the beginning of the second span, then match the right block to the remainder.
- Match the left block to the second span's suffix of length `left`, then match the right block to its prefix of length `right`.

Both children must match in one arrangement for the split to succeed. Storing indices keeps copied substrings out of the cache keys.

**Time complexity:** O(n^4) for the fixed lowercase alphabet. There are O(n^3) states, and each does at most O(n) work across its splits and equality check.
**Space complexity:** O(n^3) for cached states, plus the prefix counts and recursion stack.

## Walkthrough

Compare `"abcde"` with `"debac"`. Split the first string into `abc | de`, and use the swapped arrangement. Match `abc` with the three-character suffix `bac`, and `de` with the two-character prefix `de`.

The right block already matches. The left block can keep the split `ab | c` and swap only the characters in `ab`. This produces `bac`, so the whole case returns true.

## Common mistakes

- In the swapped arrangement, locate the matching suffix by subtracting its length from the target span's end.
- Use matching letter counts to prune impossible states. Equal counts do not establish a valid recursive scramble.
- Include both starting positions and the shared length in the memo key.

## Follow-ups

- *State:* `(i, j, length)` meaning two substrings. Try each split, with and without swapping the halves.
- *Prune quickly:* if the letter counts differ, the substrings cannot be scrambles of each other.
