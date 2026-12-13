# 115. Distinct Subsequences

**Commonly asked at:** Google

Given two strings `s` and `t`, return the number of distinct subsequences of `s` that equal `t`. A subsequence is formed by deleting some (possibly zero) characters from `s` without changing the order of the remaining characters.

**Example 1:**
```
Input: s = "rabbbit", t = "rabbit"
Output: 3
Explanation: There are 3 ways to pick "rabbit" out of "rabbbit" — you choose which of the three 'b's to drop.
```

**Example 2:**
```
Input: s = "babgbag", t = "bag"
Output: 5
```

**Constraints:**
- 1 <= s.length, t.length <= 1000
- s and t consist of English letters

## Approach

Define `dp[i][j]` as the number of ways the first `i` characters of `s` contain the first `j` characters of `t` as a subsequence.

**Base cases:** `dp[i][0] = 1` for every `i` — there's exactly one way to form the empty string as a subsequence of anything (pick nothing). `dp[0][j] = 0` for `j > 0` — an empty `s` can't contain any non-empty target.

**Transition:** for `dp[i][j]` with `i, j >= 1`, think about whether `s[i-1]` (the newest character of `s`) participates in matching `t[j-1]` (the newest character we need from `t`):
- We can always choose to **skip** `s[i-1]` and rely on the first `i-1` characters of `s` to already contain all of `t[:j]`: contributes `dp[i-1][j]`.
- If `s[i-1] == t[j-1]`, we can additionally **use** `s[i-1]` to match `t[j-1]`, which means the first `i-1` characters of `s` need to supply `t[:j-1]`: contributes `dp[i-1][j-1]`.

So `dp[i][j] = dp[i-1][j] + (dp[i-1][j-1] if s[i-1] == t[j-1] else 0)`. The "skip" option is always available (that's why it's outside the condition), while the "match" option only adds when the characters actually agree — this additive combination is what correctly counts *all* distinct index-choices rather than just checking feasibility.

The answer is `dp[len(s)][len(t)]`.

**Time complexity:** O(m * n) where m = len(s), n = len(t).

**Space complexity:** O(n) DP entries. Traverse the target prefixes from right to left for each source character. This keeps `dp[j - 1]` at its previous-row value until it has been read, so a single source character cannot be used twice. Prefixes longer than the number of source characters processed still have zero matches.

Java and C++ cap a prefix count at the largest signed 32-bit value after adding in a wider type. A prefix can have far more matches than the full target. The recurrence only adds nonnegative counts, so capping its entries preserves every final count that fits in the required range.

## Walkthrough

Count ways to form `t = "aa"` from `s = "aaa"`. The target prefixes are `""`, `"a"`, and `"aa"`.

```text
source prefix    ""    "a"    "aa"
""                1      0       0
"a"               1      1       0
"aa"              1      2       1
"aaa"             1      3       3
```

The last cell adds one way that skips the third `a` and two ways that use it. With zero-based indices, the choices are `(0,1)`, `(0,2)`, and `(1,2)`.

## Common mistakes

- Count one way to form an empty target from any prefix. Count zero ways to form a nonempty target from an empty source.
- When characters match, count both using and skipping the current source character. Distinct index choices count separately.

## Pitfall

If you compress the table to one row, update the target indices from right to left. Updating left to right can count the same source character twice by reading a value already updated on the current row.

## Follow-ups

- *State:* `dp[i][j]` is the number of ways `t[:j]` appears in `s[:i]`. On a matching character add the diagonal plus the cell above, otherwise copy the cell above.
- *One row,* iterating `j` downward.
