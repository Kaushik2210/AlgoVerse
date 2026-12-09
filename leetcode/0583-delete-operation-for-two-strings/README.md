# 583. Delete Operation for Two Strings

**Commonly asked at:** Amazon

You're given two strings `word1` and `word2`. In one step you can delete exactly one character from either string. Return the minimum number of steps needed to make `word1` and `word2` the same.

**Example 1:**
```
Input: word1 = "sea", word2 = "eat"
Output: 2
Explanation: Delete "s" from "sea" to get "ea", then delete "t" from "eat" to get "ea".
```

**Example 2:**
```
Input: word1 = "leetcode", word2 = "etco"
Output: 4
```

**Constraints:**
- 1 <= word1.length, word2.length <= 500
- word1 and word2 consist of only lowercase English letters

## Approach

Whatever characters end up staying (untouched) in both strings after deletions have to form a common subsequence of the two — and since we want to delete as few characters as possible, we want to keep as many as possible, meaning we want the *longest* common subsequence (LCS).

So first find the LCS length between `word1` and `word2` with the standard DP: `dp[i][j]` is the LCS length of `word1[:i]` and `word2[:j]`, matching characters extend the diagonal and mismatches take the best of dropping one character from either side.

Once we have the LCS length, every character in `word1` that isn't part of it must be deleted, and same for `word2`. So the answer is just `(len(word1) - lcs) + (len(word2) - lcs)`.

**Time complexity:** O(m*n) for the LCS table, where m and n are the two string lengths.

**Python auxiliary space:** O(min(m, n) + 1). Use the shorter word for the columns and save the previous-row diagonal while updating the row from left to right.

## Walkthrough

Take `word1 = "cab"` and `word2 = "acb"`. The table stores LCS lengths for each pair of prefixes.

| Prefix of `cab` | Empty | `a` | `ac` | `acb` |
| --- | --- | --- | --- | --- |
| Empty | 0 | 0 | 0 | 0 |
| `c` | 0 | 0 | 1 | 1 |
| `ca` | 0 | 1 | 1 | 1 |
| `cab` | 0 | 1 | 1 | 2 |

The bottom-right cell is `2`. Keep `ab` by deleting `c` once from each string, for a total of `2` deletions.

## Common mistakes

- Preserve relative order when deciding which letters to keep. The inputs have identical frequency counts, but keeping all three letters would preserve different orders.
- Count deletions from both strings. Equal input lengths alone tell you nothing about how many deletions are needed.

## Follow-ups

- *Answer:* `len(a) + len(b) - 2 * LCS(a, b)`.
- *Same relationship* as Minimum ASCII Delete Sum, with weights.
