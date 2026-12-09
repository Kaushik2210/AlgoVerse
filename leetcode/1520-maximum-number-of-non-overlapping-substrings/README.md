# 1520. Maximum Number of Non-Overlapping Substrings

**Commonly asked at:** Amazon

Given a string `s`, return the maximum number of non-overlapping substrings you can select such that each selected substring, if it contains any occurrence of a particular character, must contain **every** occurrence of that character in `s`. If several selections have the maximum count, return the selection with the smallest total substring length. The substrings can appear in any order.

**Example 1:**
```
Input: s = "adefaddaccc"
Output: ["e","f","ccc"]
Explanation: "e" and "f" are each self-contained single letters. "ccc" contains every occurrence of 'c'. Note that "adefadda" also satisfies the rule for 'a' and 'd', but picking it allows only `"ccc"` as a second substring, for a total of two.
```

**Example 2:**
```
Input: s = "abbaccd"
Output: ["bb","cc","d"]
```

**Constraints:**
- 1 <= s.length <= 10^5
- s consists of only lowercase English letters

## Approach

First record the first and last index of every character — a simple linear scan.

For a substring to be valid, it must be "closed" under this rule: for every character it contains, it must contain that character's entire first-to-last span. To find the smallest valid interval starting at `i`, start with `[i, last[s[i]]]` and scan the range. For each character `s[j]`, extend the endpoint to `last[s[j]]` if it lies farther right. Keep expanding until the walk reaches the current end without needing to extend further, at which point the interval is closed and minimal. Start only at the first occurrence of a character, since a later start would exclude an earlier occurrence of the starting character. While expanding, if any character inside the range has a first-occurrence index *before* `i`, no valid interval can start exactly at `i` (it would need to reach back further left), so that candidate is discarded entirely.

This produces a set of candidate intervals, each one the smallest valid "closed" substring starting at its respective position. The problem now reduces to classic interval scheduling: pick the maximum number of non-overlapping intervals from this candidate set. The greedy solution for that is well known — sort by ending position, and repeatedly take the next interval whose start is past the previous pick's end. Choosing the earliest-finishing option leaves the most room for future picks. Overlapping minimal candidates are nested and have distinct endpoints. The inner candidate therefore finishes first and covers fewer characters, which also minimizes the total length among maximum-count selections.

**Time complexity:** O(n) for the fixed 26-letter alphabet. Each of the at most 26 candidate scans can visit up to n positions. Sorting and scanning the candidate list take constant time with that bound.

**Space complexity:** O(1) for the first/last occurrence tables (bounded by the alphabet), O(n) for the output.

## Walkthrough

1. Use `s = "abacbdeed"` and zero-based indices.
2. The span for `a` starts at `[0, 2]`. The `b` at index `1` extends the interval to `[0, 4]`, giving `"abacb"`. Starting at that `b` fails because the interval contains an `a` whose first occurrence is at index `0`.
3. The other valid candidates are `"c"` at `[3, 3]`, `"deed"` at `[5, 8]`, and `"ee"` at `[6, 7]`.
4. Scan candidates by increasing end index. Pick `"c"`, skip the overlapping `"abacb"`, pick `"ee"`, and skip the overlapping `"deed"`.
5. The output is `["c", "ee"]`, with two substrings and a total length of `3`. Choosing `"abacb"` and `"ee"` also yields two substrings, with a total length of `7`.

## Common mistakes

- Keep scanning through any newly added positions when a character extends the right endpoint.
- Discard a candidate as soon as an enclosed character first occurs before the start.
- Compare total selected length when two selections have the same maximum count.

## Follow-ups

- *For each letter,* expand its interval to include all letters inside. Discard intervals that depend on an earlier start.
- *Then pick greedily by end,* preferring shorter intervals.
