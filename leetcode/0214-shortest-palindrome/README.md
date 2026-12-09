# 214. Shortest Palindrome

**Commonly asked at:** Google

You're given a string `s`. You can add characters in front of it to make it a palindrome. Return the shortest possible palindrome you can build by doing this.

**Example 1:**
```
Input: s = "aacecaaa"
Output: "aaacecaaa"
```

**Example 2:**
```
Input: s = "abcd"
Output: "dcbabcd"
```

**Constraints:**
- 0 <= s.length <= 5 * 10^4
- `s` consists of lowercase English letters only

## Approach

Since you can only prepend characters (never remove or reorder anything already in `s`), the *end* of `s` is fixed as-is. The only way to make the whole thing a palindrome is to make sure `s` itself, read backward, appears as a prefix of the final answer — which means: find the longest prefix of `s` that is already a palindrome, then prepend the reverse of everything that comes *after* that prefix. That leftover suffix (reversed) mirrors the tail of `s` that isn't part of the palindromic prefix, and gluing it to the front makes the whole string symmetric while keeping `s` completely intact at the end.

The brute-force way to find that longest palindromic prefix is to check, for each length from `len(s)` down to 0, whether `s[:length]` is a palindrome, and stop at the first one that works — O(n^2).

The Python solution builds the KMP prefix table for `s` alone, then streams its characters in reverse as the search text. After the final character, the match length gives the longest prefix of `s` that is also a suffix of its reverse. That suffix is itself the reverse of a prefix of `s`, so the match identifies the longest palindromic prefix. Reverse and prepend the unmatched suffix.

**Time complexity:** O(n) for the prefix table and reverse scan.
**Space complexity:** O(n) for the prefix table, excluding the result. The reverse scan does not allocate a second string.

## Walkthrough

For `s = "abacde"`, the reverse scan sees `e,d,c,a,b,a`. The first three letters cannot start a match. The final three match the prefix `"aba"`, so the final match length is three. Reverse the unmatched suffix `"cde"` and put it in front to get `"edcabacde"`.

## Common mistakes

- Use the match length after reading the whole reverse. Earlier matches may end before the suffix.

- On a mismatch, follow `fail[length - 1]` while a shorter candidate prefix exists.
- Slice at the final match length, then reverse that suffix before prepending it.

## Follow-ups

- *Reduce to a prefix check:* find the longest prefix that is a palindrome, then prepend the reverse of the remainder.
- *KMP trick:* the failure function of `s + "#" + reverse(s)` gives that length in O(n).
