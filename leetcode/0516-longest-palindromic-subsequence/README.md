# 516. Longest Palindromic Subsequence

**Commonly asked at:** Amazon, Google, Microsoft

You're given a string `s`. Return the length of the longest palindromic *subsequence* in it (a subsequence keeps the relative order of characters but doesn't need them to be contiguous, unlike a substring).

**Example 1:**
```
Input: s = "bbbab"
Output: 4
Explanation: One longest palindromic subsequence is "bbbb".
```

**Example 2:**
```
Input: s = "cbbd"
Output: 2
Explanation: One longest palindromic subsequence is "bb".
```

**Constraints:**
- 1 <= s.length <= 1000
- s consists only of lowercase English letters

## Approach

This is a different problem from Palindromic Substrings (#647) despite the similar name — that one counts *contiguous* palindromic substrings via expand-around-center, this one finds the *longest* palindromic *subsequence*, where characters can be skipped. Expand-around-center doesn't apply here since a palindromic subsequence doesn't need to occupy a contiguous range.

The clean way to think about it: the longest palindromic subsequence of `s` is exactly the longest common subsequence between `s` and its reverse. But there's also a direct interval DP that captures the same idea without needing to build the reversed string. Define `dp[i][j]` as the length of the longest palindromic subsequence within the substring `s[i..j]` (inclusive on both ends). If `s[i] == s[j]`, those two matching ends can both be included in the palindrome, wrapping around whatever's found in between: `dp[i][j] = dp[i+1][j-1] + 2`. If `s[i] != s[j]`, the two ends can't both be used together, so take the best of leaving off one end or the other: `dp[i][j] = max(dp[i+1][j], dp[i][j-1])`.

Base case: a single character is a palindrome of length 1, so `dp[i][i] = 1`. Fill the table by increasing substring length (or equivalently iterate `i` from the end of the string backward and `j` from `i` forward), since `dp[i][j]` depends on strictly smaller subproblems. The final answer is `dp[0][n-1]`.

Python keeps one row of the interval table. As `right` moves forward, `dp[right]` still holds the previous row's value, `dp[right - 1]` already holds the current row's value, and `inner` holds the previous row's diagonal entry. Save the old `dp[right]` before writing to it so it can become `inner` at the next column. Java and C++ keep the full table.

**Time complexity:** O(n²) because all implementations evaluate O(n²) intervals in constant time each.

**Space complexity:** O(n) for the Python row and O(n²) for the Java and C++ tables.

## Walkthrough

Take `s = "agba"`. A one-letter interval has value 1. For the inner substring `"gb"`, the endpoints differ, so take the better of `"g"` and `"b"`, both of length 1.

```text
interval    decision                         best length
g           single character                 1
b           single character                 1
gb          drop either endpoint             1
agba        match outer a's around the inner  3
```

The two outer `a` characters add 2 to the inner optimum. Both `"aga"` and `"aba"` attain length 3 as subsequences.

In Python, the row changes from `[0, 1, 1, 1]` for intervals starting at `g` to `[1, 1, 1, 3]` for intervals starting at the first `a`. Just before writing the final 3, `inner` is the saved length for `"gb"`.

## Common mistakes

- Skip either endpoint when they differ. The best palindrome may keep the characters between them.
- Treat an empty inner interval as length zero. Adjacent equal characters can therefore contribute a palindrome of length two.
- Save the old value at the current column before overwriting it. Otherwise the next matching pair can use the wrong inner interval.

## Follow-ups

- *Equivalent formulation:* the answer is the longest common subsequence of `s` and its reverse.
- *Less memory:* each row depends only on the previous one, so the table can shrink to O(n).
- *Do not confuse with* Longest Palindromic Substring, which must be contiguous.
