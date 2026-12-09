# 318. Maximum Product of Word Lengths

**Commonly asked at:** Google

You're given a string array `words`. Find the maximum value of `length(words[i]) * length(words[j])` over all pairs of indices `i != j`, where `words[i]` and `words[j]` don't share any common letters. If no such pair exists, return 0.

**Example 1:**
```
Input: words = ["abcw","baz","foo","bar","xtfn","abcdef"]
Output: 16
Explanation: "abcw" and "xtfn" share no letters, lengths 4 and 4, product 16
```

**Example 2:**
```
Input: words = ["a","ab","abc","d","cd","bcd","abcd"]
Output: 4
Explanation: "ab" and "cd" share no letters, lengths 2 and 2, product 4
```

**Example 3:**
```
Input: words = ["a","aa","aaa","aaaa"]
Output: 0
Explanation: every word only contains 'a', so no valid pair exists
```

**Constraints:**
- 2 <= words.length <= 1000
- 1 <= words[i].length <= 1000
- words[i] consists only of lowercase English letters

## Approach

The brute-force check for "do these two words share a letter" is comparing every letter of one word against every letter of the other — O(L1 * L2) per pair, and with up to 1000 words that's slow when repeated for every pair.

Since the alphabet is fixed at 26 lowercase letters, each word's letter set fits in a single integer bitmask: bit `i` is set if the word contains the `i`-th letter. Building that mask for a word is O(L). Once every word has its mask precomputed, checking whether two words share any letter collapses to a single bitwise AND — `mask[i] & mask[j] == 0` means no shared letters, done in O(1) instead of O(L1*L2).

Python keeps the longest word length for each mask, then checks pairs of distinct masks. Words sharing a mask are compatible with exactly the same partners, so a shorter word with that mask cannot improve the answer. For example, when comparing with `"bbbb"`, `"aaaa"` dominates `"a"`.

**Python time complexity:** O(T + u²) expected, where `T` is the total number of characters and `u` is the number of distinct masks. Each pair needs one bitwise AND over the fixed alphabet.

**Python space complexity:** O(u) for the mask-to-length map and the list of mask groups.

## Walkthrough

Use `words = ["aabb", "cd", "bce"]`. With bit 0 for `a`, the masks are 3, 12, and 22.

```text
pair         mask AND    usable length product
aabb, cd     0           4 * 2 = 8
aabb, bce    2           -
cd, bce      4           -
```

The first pair has no shared letter and yields 8. The mask for `aabb` records just `a` and `b`, but all four letters count toward its length.

## Common mistakes

- Use bitwise OR when building a mask. XOR would clear a letter's bit when the letter appears twice.
- Multiply the original word lengths. The number of set bits counts distinct letters only.

## Follow-ups

- *One bitmask per word* (26 bits). Two words share no letter if the masks AND to zero.
- *Keep the longest word per mask* to reduce comparisons.
