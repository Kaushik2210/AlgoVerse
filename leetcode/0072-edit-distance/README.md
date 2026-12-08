# 72. Edit Distance

**Commonly asked at:** Google, Amazon, Meta, Microsoft

Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` into `word2`. The allowed operations, each counting as one step, are: insert a character, delete a character, or replace a character.

**Example 1:**
```
Input: word1 = "horse", word2 = "ros"
Output: 3
Explanation: horse -> rorse (replace 'h' with 'r')
             rorse -> rose (remove 'r')
             rose -> ros (remove 'e')
```

**Example 2:**
```
Input: word1 = "intention", word2 = "execution"
Output: 5
```

**Constraints:**
- 0 <= word1.length, word2.length <= 500
- word1 and word2 consist of lowercase English letters

## Approach

This is the classic Levenshtein distance problem. Define `dp[i][j]` as the minimum number of operations to convert the first `i` characters of `word1` into the first `j` characters of `word2`.

**Base cases:** converting an empty prefix of `word1` into a `j`-length prefix of `word2` takes `j` insertions, so `dp[0][j] = j`. Symmetrically, `dp[i][0] = i` (delete all `i` characters).

**Transition:** for `dp[i][j]` with `i, j >= 1`, look at the last characters `word1[i-1]` and `word2[j-1]`:
- If they match, no operation is needed for this pair — `dp[i][j] = dp[i-1][j-1]`.
- If they don't match, take the best of three choices, each costing 1 plus the result of a smaller subproblem:
  - **Replace** `word1[i-1]` with `word2[j-1]`: `1 + dp[i-1][j-1]`
  - **Delete** `word1[i-1]`: `1 + dp[i-1][j]`
  - **Insert** `word2[j-1]` into `word1`: `1 + dp[i][j-1]`
  - `dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])`

The answer is `dp[len(word1)][len(word2)]`.

Since each row only depends on the row above and the current row so far, this can be rolled down to O(min(m, n)) space with a 1D array, but the straightforward 2D table is clear and well within the 500x500 constraint.

**Time complexity:** O(m * n) where m, n are the lengths of `word1` and `word2` — one entry computed per cell.

**Python auxiliary space:** O(min(m, n) + 1). Edit distance is symmetric, so use the shorter word for the columns. The old current entry is the cell above, the updated left entry is the current row's neighbor, and a saved scalar holds the previous row's diagonal.

## Walkthrough

```
      r  o  s
  h   1  2  3
  o   2  1  2
  r   2  2  2
  s   3  3  2
  e   4  4  3
```

## Common mistakes

- The first row and column are not zero: turning an empty string into `k` letters costs `k`.
- On a mismatch, compare all three operations. Insertions and deletions can give a lower cost than replacement.

## Follow-ups

- *Save memory:* keep one row and the previous diagonal value.
- *Different operation costs:* weight each of the three choices.
