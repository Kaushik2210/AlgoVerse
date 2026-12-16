# 30. Substring with Concatenation of All Words

**Commonly asked at:** Amazon, Google

You're given a string `s` and an array `words`, where every word in `words` has the same length. Find every starting index in `s` where a substring is a concatenation of each word in `words` exactly once, in any order (with no extra characters between them). Return all such starting indices, in any order.

**Example 1:**
```
Input: s = "barfoothefoobarman", words = ["foo","bar"]
Output: [0,9]
Explanation: The substring starting at 0 is "barfoo" which is "bar" + "foo".
The substring starting at 9 is "foobar" which is "foo" + "bar".
```

**Example 2:**
```
Input: s = "wordgoodgoodgoodbestword", words = ["word","good","best","word"]
Output: []
```

**Example 3:**
```
Input: s = "barfoofoo", words = ["foo","bar"]
Output: [0]
```

**Constraints:**
- 1 <= s.length <= 10^4
- 1 <= words.length <= 5000
- 1 <= words[i].length <= 30
- words[i] and s consist of lowercase English letters
- Every word in `words` has the same length

## Approach

Build a frequency map for the required words. A match spans exactly `word_len * len(words)` characters. The words inside any match start at indices with the same remainder modulo `word_len`, so run one sliding window per remainder.

Read one word-sized chunk at a time. An unknown chunk breaks the current window, so clear the counts and restart just after it. For a known chunk, increment its count. If the count exceeds its quota, remove chunks from the left until all counts fit again. Once the window reaches the target length, every required count must be filled, so record the left index. Keep scanning so overlapping matches can count too.

Each chunk enters its window once and leaves at most once. Java and C++ keep word IDs in the window, so removing a chunk does not require slicing or hashing it again. C++ uses string views to look up chunks without copying their characters.

**Time complexity:** O((n + m) * w) expected for string slicing and hashing, where `n` is the text length, `m` is the number of words, and `w` is their common length. Across all offsets there are at most `n` chunk positions.

**Auxiliary space:** O(d * w) for Python. Java and C++ use O(m + d) entries for the word IDs, counts, and queue. Java allocates temporary substring keys during lookups. These bounds exclude the returned indices.

## Walkthrough

Use `s = "abababcdab"` and `words = ["ab", "ab", "cd"]`. Scan remainder 0 in two-character steps.

| Chunk start | Chunk | Window after adjustment |
| --- | --- | --- |
| 0 | `ab` | `ab` |
| 2 | `ab` | `ab, ab` |
| 4 | `ab` | The quota is two, so remove the first `ab` and move the left edge to 2. |
| 6 | `cd` | `ab, ab, cd` matches at index 2. |
| 8 | `ab` | Remove the `ab` at index 2. The remaining `ab, cd, ab` matches at index 4. |

Remainder 1 finds no match. The result is `[2, 4]`.

## Common mistakes

- Track counts, including duplicate words. A set alone loses their quotas.
- Check every remainder. A match can start between the chunk boundaries used by the first window.
- Shrink until the excess count is gone, then keep scanning for overlaps.

## Follow-ups

- *Offsets:* all words share one length, so run a separate word-sized sliding window for each starting offset from 0 to length - 1.
- *Duplicates in `words`:* count words in a map rather than using a set.
