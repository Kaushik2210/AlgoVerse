# 472. Concatenated Words

**Commonly asked at:** Google, Amazon

You're given a list of distinct strings `words` (no duplicates, no empty strings). Return every word in the list that can be formed entirely by concatenating **at least two** other, shorter words from the same list. Order of the returned words doesn't matter.

**Example 1:**
```
Input: words = ["cat","cats","catsdogcats","dog","dogcatsdog","hippopotamuses","rat","ratcatdogcat"]
Output: ["catsdogcats","dogcatsdog","ratcatdogcat"]
Explanation: "catsdogcats" = "cats" + "dog" + "cats", "dogcatsdog" = "dog" + "cats" + "dog", "ratcatdogcat" = "rat" + "cat" + "dog" + "cat".
```

**Example 2:**
```
Input: words = ["cat","dog","catdog"]
Output: ["catdog"]
```

**Constraints:**
- 1 <= words.length <= 10^4
- Each word has 1 to 30 characters.
- words[i] consists of only lowercase English letters
- All words are unique.
- The combined length of all words is at most 100,000.

[LeetCode problem and constraints](https://leetcode.com/problems/concatenated-words/description/)

## Approach

Build a trie containing the dictionary. For each candidate word, mark position 0 reachable. A position is reachable when the prefix before it can be made from dictionary words. From each reachable position, follow trie edges one character at a time. Stop that scan when an edge is missing. Each terminal node marks another reachable position.

Accept when a piece reaches the end from a start greater than 0. The prefix before that piece already consists of at least one dictionary word, so the candidate uses at least two pieces. A trie match from position 0 through the whole word is insufficient on its own.

**Python time complexity:** O(sum of L²) across the dictionary. For a word of length `L`, there are at most `L` starts and `L` trie lookups per start. This includes the linear cost of building the trie and assumes constant-time child lookups.

**Python space complexity:** O(T + M), where `T` is the combined word length and `M` is the longest word length. The trie holds at most `T` character nodes and the reachability array holds at most `M + 1` entries.

Java and C++ use the same reachability idea with a hash set and check candidate substrings directly. Copying and hashing the substrings can take O(L³) time per word.

## Walkthrough

Use `words = ["a","ab","bc","abc","aba"]`. For each candidate, a reachable prefix can extend only by a dictionary word.

```text
candidate    useful split    result
abc          a | bc          true
aba          ab | a          true
ab           a | b           false
```

Both prefixes `a` and `ab` are reachable in `abc`. The cut after `a` succeeds because `bc` is present. The cut after `ab` leaves `c`, which is absent.

## Common mistakes

- Try other reachable cuts when a longer prefix leads nowhere. Greedily choosing `ab` in `abc` misses a valid split.
- Exclude the whole candidate as its only piece. Every candidate is in the dictionary, so that match would accept it without any concatenation.

## Follow-ups

- *Sort by length* and add words to a set as you go. Check each word with the Word Break DP against shorter words only.
- *Reject the empty prefix:* a word cannot be built from itself alone.
