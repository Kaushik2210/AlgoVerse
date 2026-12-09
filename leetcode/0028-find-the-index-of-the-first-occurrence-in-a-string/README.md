# 28. Find the Index of the First Occurrence in a String

**Commonly asked at:** Amazon, Microsoft

Given two strings `haystack` and `needle`, return the index of the first occurrence of `needle` in `haystack`, or `-1` if `needle` is not part of `haystack`.

**Example 1:**
```
Input: haystack = "sadbutsad", needle = "sad"
Output: 0
Explanation: "sad" occurs at index 0 and 6, the first occurrence is at index 0.
```

**Example 2:**
```
Input: haystack = "leftosee", needle = "leeto"
Output: -1
Explanation: "leeto" does not appear in "leftosee".
```

**Constraints:**
- 1 <= haystack.length, needle.length <= 10^4

## Approach

The brute-force approach tries every starting position in `haystack` and checks whether `needle` matches there character by character, bailing out on the first mismatch. That's O(n*m) in the worst case (think `haystack = "aaaa...a"`, `needle = "aaa...ab"`), because a partial match can fail late and force restarting the comparison from scratch at the next position, throwing away everything already learned about the partial match.

KMP fixes that by never re-examining characters of `haystack` unnecessarily. The key insight is a precomputed "failure function" (LPS array — longest proper prefix that's also a suffix) built once over `needle`: for every prefix of `needle`, it tells you the length of the longest prefix of `needle` that is also a suffix of that prefix. When a mismatch happens partway through a match, this table tells you exactly how far the needle pointer can safely "fall back" to — reusing the fact that the characters already matched form a known prefix of `needle` — instead of restarting the needle pointer at 0 and re-scanning haystack characters that were already consumed.

Building the LPS array is itself a two-pointer scan over `needle`: track the length of the current matching prefix/suffix as you extend a candidate pointer through `needle`, falling back within the LPS table itself on a mismatch. Then the main scan walks `haystack` once with a needle pointer that only ever moves forward or falls back via the table — the haystack pointer never moves backward, and a fallback can compare the current character again. The scan still takes O(n + m) including preprocessing.

**Time complexity:** O(n + m), where `n = len(haystack)` and `m = len(needle)`. Python returns in O(1) if the needle is longer than the haystack, before building the LPS table.

**Space complexity:** O(m) for the LPS table.

## Walkthrough

Search for `needle = "aab"` in `haystack = "aaaab"`. The LPS table is `[0, 1, 0]`. After two matches, `i = 2` points at the third `a` and `j = 2` points at `b`.

On that mismatch, set `j = lps[1] = 1` and keep `i = 2`. The current `a` now matches. At `i = 3` the same fallback and match happen again. The final `b` match advances the pointers to `i = 5` and `j = 3`, so the method returns `i - j = 2`.

## Common mistakes

- Keep the haystack pointer on the current character when a mismatch falls back through LPS.
- Subtract the matched length from the advanced haystack pointer to get the start index.

## Follow-ups

- *Guaranteed linear time:* KMP builds a failure table so the haystack pointer never moves backward.
- *Rolling hash:* Rabin-Karp compares window hashes first, verifying only on equality.
- *Empty needle:* the answer is 0.
