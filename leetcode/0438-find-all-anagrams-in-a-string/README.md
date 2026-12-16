# 438. Find All Anagrams in a String

**Commonly asked at:** Amazon, Facebook, Microsoft

You're given two strings `s` and `p`. Return the starting indices of every substring of `s` that is an anagram of `p`.

**Example 1:**
```
Input: s = "cbaebabacd", p = "abc"
Output: [0,6]
Explanation: "cba" starting at 0 and "bac" starting at 6 are both anagrams of "abc".
```

**Example 2:**
```
Input: s = "abab", p = "ab"
Output: [0,1,2]
```

**Constraints:**
- 1 <= s.length, p.length <= 3*10^4
- s and p consist of lowercase English letters

## Approach

This is the same fixed-size sliding window idea as checking for a permutation as a substring, just collecting every match instead of stopping at the first one.

Build a frequency counter `need` for `p`, and a frequency counter `window` for the first `len(p)` characters of `s`. Compare them — if equal, index 0 is a match. Then slide the window across `s` one character at a time: add the character entering on the right, remove the one leaving on the left, and check equality again after each slide. Every index where the counters match gets added to the result.

Since anagram just means "same letter multiset," comparing frequency counters is exactly the right equality check — order inside the window doesn't matter.

Java and C++ track how many letters have a nonzero difference between the window and target counts. Only the entering and leaving letters can change that total. A full window matches when the total is zero.

**Time complexity:** O(n) where n = len(s) — each position enters and leaves the window once; counter comparisons are bounded by the 26-letter alphabet.

**Python space complexity:** O(1) for the counters and prefix iterator, plus O(k) for the output indices. `islice` feeds the first window directly to the counter without copying a substring.

## Walkthrough

Search for anagrams of `"aab"` in `"aaabaa"`. Keep a window of length 3 and update its counts by removing one letter and adding one letter.

```text
start    window    a count    b count    match
0        aaa       3          0          no
1        aab       2          1          yes
2        aba       2          1          yes
3        baa       2          1          yes
```

Return `[1,2,3]`. The matching windows overlap, so the window still advances by one after finding a match.

## Common mistakes

- Compare counts as well as membership. A repeated letter in the pattern has to occur the same number of times in the window.
- Record the start index of each match. If the scan index points at the right end, subtract the window length minus one.

## Follow-ups

- *Boolean version* (LeetCode 567): return true on the first matching window.
- *Constant-time compare:* keep a count of letters whose window frequency equals the target, instead of comparing all 26 counts at every step.
