# 1898. Maximum Number of Removable Characters

**Commonly asked at:** Amazon

You're given strings `s` and `p` where `p` is a subsequence of `s`, and an array `removable` containing distinct indices of `s`, ordered in the sequence they'd be removed. For a `k` from `0` to `removable.length`, mark the first `k` indices in `removable` as removed from `s`; call `k` *valid* if `p` is still a subsequence of the resulting string. Return the maximum valid `k`.

**Example 1:**
```
Input: s = "abcacb", p = "ab", removable = [3,1,0]
Output: 2
Explanation: Removing indices 3 and 1 leaves "accb", and "ab" is still a subsequence (a at index 0, b at the end).
Removing indices 3, 1, and 0 as well leaves "ccb", where "ab" is no longer a subsequence. So the maximum valid k is 2.
```

**Example 2:**
```
Input: s = "abcbddddd", p = "abcd", removable = [3,2,1,4,5,6]
Output: 1
```

**Example 3:**
```
Input: s = "abcab", p = "abc", removable = [0,1,2,3]
Output: 0
```

**Constraints:**
- 1 <= p.length <= s.length <= 10^5
- 0 <= removable.length < s.length
- 0 <= removable[i] < s.length
- p is a subsequence of s
- s and p both consist of lowercase English letters

## Approach

The core check — "is `p` still a subsequence of `s` after removing a specific set of indices?" — is a simple O(n) two-pointer scan. The question is how many prefixes of `removable` to try before finding the answer, and trying every `k` from 0 upward one at a time could mean up to `O(n)` subsequence checks, each `O(n)`, giving `O(n^2)` — too slow for `n` up to 10^5.

The trick is that "validity" of `k` is monotonic: if removing the first `k` indices still leaves `p` as a subsequence, then removing any smaller prefix (fewer removals) also leaves `p` as a subsequence, since removing fewer characters can only help, never hurt, `p`'s chances of surviving as a subsequence. So as `k` increases from 0, validity can only go from true to false, never back — a single flip point. That's exactly the structure binary search needs.

In Python, record the one-based removal step of each position in `s` once. Use a step greater than the length of `removable` for positions that never get removed. During a binary-search probe at `k`, skip positions with removal step at most `k`. Scan the remaining characters in place and return success as soon as the last character of `p` matches.

**Python time complexity:** O(n · (1 + log(r + 1))) for text length `n` and `r` removable positions. The preprocessing takes O(n + r), and each probe scans at most `n` characters.

**Python space complexity:** O(n) for the removal-step array, reused across probes.

## Walkthrough

```text
Input: s = "abacbde", p = "abd", removable = [2, 3, 1, 0, 6]
Output: 3
```

1. Start with bounds `lo = 0` and `hi = 5`. The upper midpoint is `3`.
2. Skip original indices `2, 3, 1`. The remaining characters are `"abde"`. Match `a`, `b`, and `d` at original indices `0, 4, 5`, then set `lo = 3`.
3. Try the new midpoint `4`. Skipping index `0` as well leaves `"bde"`, which has no `a`. Set `hi = 3`. Both bounds now equal `3`.

## Common mistakes

- Take exactly the first `k` entries of `removable` in their given order.
- Skip marked positions during a scan of the original string so every index keeps its original meaning.
- Use the upper midpoint with `lo = mid` on success so the bounds converge when they are one apart.

## Follow-ups

- *Monotone:* if removing `k` characters keeps `p` a subsequence, so does removing fewer.
- *Check with a subsequence test* after marking the first `k` removed indices.
