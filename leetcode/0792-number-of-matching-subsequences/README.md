# 792. Number of Matching Subsequences

**Commonly asked at:** Google

You're given a string `s` and an array of strings `words`. Return the number of words in `words` that are a subsequence of `s`.

**Example 1:**
```
Input: s = "abcde", words = ["a","bb","acd","ace"]
Output: 3
Explanation: "a", "acd", and "ace" are subsequences of "abcde". "bb" is not.
```

**Example 2:**
```
Input: s = "dsahjpjauf", words = ["ahjpjau","ja","ahbwzgqnuk","tnmlanowax"]
Output: 2
```

**Constraints:**
- 1 <= s.length <= 5 * 10^4
- 1 <= words.length <= 5000
- 1 <= words[i].length <= 50
- s and words[i] consist of only lowercase English letters

## Approach

Checking each word against `s` independently with the standard two-pointer subsequence check works, but it's O(len(s)) per word in the worst case, which adds up when there are thousands of words — that's up to 5000 * 50000 character comparisons.

Instead, do one single pass over `s` and let it drive progress on every word simultaneously. For each word, all we ever need to know is which single character it's currently waiting to match next. Group words into 26 buckets keyed by that next-needed character (using each word's own progress pointer, not its full content).

Then scan `s` once. At character `ch`, grab the entire bucket of words currently waiting on `ch` — every one of them just got its next character satisfied. Advance each of those words' pointers by one: if a word's pointer reaches its end, it's fully matched, so count it; otherwise, re-file it into the bucket for whatever character it needs next. Detach the old bucket for `ch` before processing it. An advanced word can join the new bucket for `ch` when it needs the same letter again.

Because each word only ever gets touched from a bucket when the current `s` character happens to be exactly what it needs, and it gets touched at most once per character of the word, the total work across all words is proportional to the total length of `words`, not len(s) times the number of words.

**Time complexity:** O(len(s) + sum of len(words[i])) — each character of `s` does O(1) work amortized per word currently pending on it, and each word gets advanced at most as many times as its own length.

**Space complexity:** O(w) for the bucket entries, where w is the number of words. Each unfinished entry holds a reference to one input word and its next index.

## Walkthrough

Use `s = "abab"` and `words = ["aa", "ab", "ba", "aa", "aaa"]`. The word `"aa"` has two separate entries.

1. The first `a` advances both copies of `"aa"` and the entry for `"aaa"` back into the `a` bucket. It moves `"ab"` to the `b` bucket.
2. The first `b` completes `"ab"` and moves `"ba"` to the `a` bucket. The count is 1.
3. The second `a` completes both copies of `"aa"` and `"ba"`. The entry for `"aaa"` still needs one more `a`, and the final `b` leaves it waiting.

The output is `4`.

## Common mistakes

- Detach the current bucket before advancing its entries. A word that needs the same letter again must wait for a later position in `s`.
- Keep a separate entry or a frequency for each duplicate word. Every copy that finishes contributes to the count.

## Follow-ups

- *Buckets by next needed letter:* process the text once, moving each word to the bucket of its next letter.
- *Alternative:* store index lists per letter and binary search for each word character.
