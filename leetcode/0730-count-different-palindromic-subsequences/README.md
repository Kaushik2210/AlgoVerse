# 730. Count Different Palindromic Subsequences

**Commonly asked at:** Google

Given a string `s`, return the number of different non-empty palindromic subsequences in `s`. Since the answer can be huge, return it modulo `10^9 + 7`. A subsequence counts as "different" if the resulting sequence of characters is different, even if the two subsequences were picked from different index sets — so duplicate characters at different positions don't create duplicate answers, only distinct strings matter. The input only ever contains the characters `a`, `b`, `c`, `d`.

**Example 1:**
```
Input: s = "bccb"
Output: 6
Explanation: The 6 distinct palindromic subsequences are 'b', 'c', 'bb', 'cc', 'bcb', 'bccb'.
Note that 'bcb' is counted only once, even though it occurs twice.
```

**Example 2:**
```
Input: s = "abcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcdabcda"
Output: 35419734
Explanation: The count of distinct non-empty palindromic subsequences, taken modulo 10^9 + 7.
```

**Constraints:**
- 1 <= s.length <= 1000
- s[i] is either 'a', 'b', 'c', or 'd'

## Approach

*Note: this is one of the harder interval-DP problems on LeetCode — the tricky part isn't the recurrence shape (that part is standard interval DP), it's getting the "count distinct strings, not distinct index pairs" bookkeeping right without any hashing or set structure, which is what keeps it in O(n^2) instead of blowing up.*

Brute force would be to generate every subsequence, dedupe them in a set, and check which are palindromes — completely infeasible since there are up to `2^1000` subsequences.

The standard move for "properties of substrings/subranges" is interval DP: let `dp[i][j]` be the number of distinct non-empty palindromic subsequences using only characters from `s[i..j]`. The answer is `dp[0][n-1]`.

The hard part is the recurrence, because we must count *distinct strings*, not distinct pairs of indices. Two cases:

**`s[i] != s[j]`:** any palindromic subsequence of `s[i..j]` either avoids `s[j]` (so it's a palindromic subsequence of `s[i..j-1]`) or avoids `s[i]` (so it's one of `s[i+1..j]`). Adding these two counts double-counts anything that avoids both ends, i.e. every palindromic subsequence of `s[i+1..j-1]`, so subtract that overlap:
```
dp[i][j] = dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1]
```

**`s[i] == s[j]` (call this character `c`):** every distinct palindromic subsequence of the *inner* range `s[i+1..j-1]` can be wrapped in `c` on both sides to make a new distinct palindrome, contributing `2 * dp[i+1][j-1]` (once as itself, once wrapped in `c...c`), plus the additional candidates `c` and `cc`. But that "wrap everything" logic overcounts when `c` also appears *inside* the inner range, because then some of those wrapped palindromes are indistinguishable from ones you'd get by wrapping a different, narrower occurrence of `c`. To fix this, find the leftmost occurrence of `c` after `i` (call it `lo`) and the rightmost occurrence of `c` before `j` (call it `hi`):
- If there's no `c` inside at all (`lo > hi`): nothing to double-count, so `dp[i][j] = 2*dp[i+1][j-1] + 2` (the `+2` accounts for `c` and `cc` themselves).
- If there's exactly one `c` inside (`lo == hi`): the inner interval already contributes `c`, so only `cc` adds a distinct palindrome: `dp[i][j] = 2*dp[i+1][j-1] + 1`.
- If there are two or more `c`s inside (`lo < hi`): both `c` and `cc` already occur in the inner interval. A wrapped palindrome `c + p + c` also occurs there exactly when its non-empty middle `p` fits between `lo` and `hi`. Subtract the number of such middles: `dp[i][j] = 2*dp[i+1][j-1] - dp[lo+1][hi-1]`.

Before filling `dp`, the Python version links each occurrence of a character to the previous and next occurrences of that same character. This takes one pass through the input. For equal endpoints, `next_same[i]` gives `lo` and `previous_same[j]` gives `hi`. If there are no interior matches, these indices are the opposite endpoints and `lo > hi`.

Fill `dp` by increasing interval length. Single-character intervals contribute 1 and empty intervals contribute 0. Reduce each result modulo `10^9 + 7`.

**Python time complexity:** O(n²) for the interval table. Preprocessing takes O(n), and every interval uses constant-time lookups.

**Python space complexity:** O(n²) for the `dp` table, plus O(n) for the links between occurrences.

## Walkthrough

Use `s = "aabaa"` and number the characters from 0 through 4.

1. The interval `s[1..3] = "aba"` has four distinct non-empty palindromic subsequences, `a`, `b`, `aa`, and `aba`.
2. The outer endpoints are both `a`, with inner occurrences at indices 1 and 3. The interval between those inner occurrences is `s[2..2] = "b"`, which contributes one to the overlap in the recurrence.
3. Compute `dp[0][4] = 2 * 4 - 1 = 7`. The seven strings are `a`, `b`, `aa`, `aaa`, `aaaa`, `aba`, and `aabaa`. The answer is `7`.

On `"aa"`, the same lookups give `lo = 1` and `hi = 0`. The interval has no interior match, so only the two new strings `a` and `aa` contribute.

## Common mistakes

- Count each resulting string once even if several index selections produce it.
- Treat empty intervals as zero so the recurrence handles adjacent endpoints.
- Normalize the result after subtraction into the range from 0 through `10^9 + 6`.

## Follow-ups

- *Interval DP:* when the end characters differ, add the two sub-intervals and subtract the overlap. When they match, count the repeats inside.
- *Use a modulus* since the counts grow large.
