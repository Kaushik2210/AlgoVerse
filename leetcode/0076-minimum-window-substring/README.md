# 76. Minimum Window Substring

**Commonly asked at:** Meta, Uber, LinkedIn, Google, Amazon

Given two strings `s` and `t`, return the smallest substring of `s` that contains every character of `t` (including duplicates — if `t` has two `'a'`s, the window needs at least two `'a'`s). If no such substring exists, return an empty string.

**Example 1:**
```
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
Explanation: The minimum window substring "BANC" includes 'A', 'B', and 'C' from t.
```

**Example 2:**
```
Input: s = "a", t = "a"
Output: "a"
```

**Example 3:**
```
Input: s = "a", t = "aa"
Output: ""
Explanation: t needs two 'a's but s only has one, so no window can satisfy it.
```

**Constraints:**
- 1 <= s.length, t.length <= 10^5
- s and t consist of uppercase and lowercase English letters

## Approach

Track a balance for each character required by the target. A positive balance means the window still needs copies. A zero means it has exactly enough, and a negative value counts extras. Ignore characters outside the target map.

Add characters at the right edge until every required occurrence is present. While the window is valid, record its length and remove characters from the left. A window as short as the target is already optimal, so return immediately.

**Time complexity:** O(len(s) + len(t)).
**Space complexity:** O(U) for U distinct target characters, excluding the returned slice.

## Walkthrough

For `s = "ADOBECODEBANC"` and `t = "ABC"`, the first valid window is `"ADOBEC"`. Later, the suffix `"BANC"` supplies the three required letters in just four positions. Removing the leading B makes the window invalid, so return `"BANC"`.

For `s = "abxxxx"` and `t = "ab"`, the first two characters form a length-two match. No shorter window can contain both required characters.

## Common mistakes

- Count required occurrences, including repeats.
- A surplus copy can leave without creating a deficit.
- Keep positions in the original string so the returned slice still includes intervening characters.

## Follow-ups

- *Track a single counter:* count how many distinct required characters are fully satisfied, so each step is O(1) instead of comparing two maps.
- *Characters must appear in order* (LeetCode 727): the window becomes a subsequence match, and the greedy expand-then-shrink needs a two-pass scan.
