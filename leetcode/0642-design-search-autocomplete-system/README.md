# 642. Design Search Autocomplete System

**Commonly asked at:** Google, Facebook

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway because "trie plus frequency ranking" is a classic pattern behind real-world autocomplete/search-suggestion features.*

Design a search autocomplete system for a search engine. Users type a sentence (ending with `#`) one character at a time. Implement the `AutocompleteSystem` class:

- `AutocompleteSystem(String[] sentences, int[] times)` — initializes the object with historical sentences and their search frequency.
- `List<String> input(char c)` — this is called every time the user types a character `c`.
  - If `c == '#'`, the user finished typing the current sentence: store it in the historical data (incrementing its frequency, or adding it with frequency 1 if it's new), and return an empty array.
  - Otherwise, return the top 3 historical sentences that start with what's been typed so far, sorted by frequency (descending), breaking frequency ties by ASCII/lexicographical order. If fewer than 3 such sentences exist, return all of them.

**Example:**
```
Input:
["AutocompleteSystem", "input", "input", "input", "input"]
[[["i love you","island","iroman","i love leetcode"],[5,3,2,2]], ["i"], [" "], ["a"], ["#"]]

Output:
[null, ["i love you","island","i love leetcode"], ["i love you","i love leetcode"], [], []]

Explanation:
Typing "i" matches all 4 historical sentences that start with "i" but only the top 3 by frequency are returned.
Typing " " (so far "i ") narrows it to sentences starting with "i ": "i love you" and "i love leetcode".
Typing "a" (so far "i a") matches nothing.
Typing "#" finishes "i a" as a new sentence with frequency 1, and returns [].
```

**Constraints:**
- n == sentences.length == times.length
- 1 <= n <= 100
- 1 <= sentences[i].length <= 100
- 1 <= times[i] <= 50
- Characters are lowercase English letters, spaces, or `'#'`
- At most 5000 calls total to input

## Approach

The core structure is a **trie** built from the historical sentences. Each prefix node stores a map from complete sentences that pass through it to their frequencies.

Build the trie once in the constructor. Insert every historical sentence character by character and record its frequency at each prefix node along the path. Also keep a global sentence-to-frequency map for updates on `#`.

For `input(c)`, keep the current typed prefix and a pointer that advances one trie node per character. If the pointer falls off the trie, keep buffering characters and return an empty list until the next `#`. On `#`, increment the full sentence's frequency in the global map, write the new count along its trie path, reset the prefix and pointer, and return an empty list.

For a matching prefix, take the candidates from the current node's map and sort them by frequency descending, then lexicographically ascending. Return the first three entries.

**Time complexity:** Building the trie takes O(S) prefix-map updates for S total characters across the historical sentences. A matching keystroke takes O(K log K) candidate comparisons for K matches. A tied comparison can scan up to M characters, where M is the longest candidate length. Saving a sentence of length L on `#` takes O(L) prefix-map updates. These counts exclude string copy and hash costs.

**Space complexity:** O(S) trie nodes and map entries for the stored sentences. Implementations with string copies in each prefix map also pay for those copies.

## Walkthrough

Start with sentences `["tea", "team", "teal", "tent"]` and frequencies `[3, 2, 2, 2]`. Enter the characters in `team#t` in order.

1. Enter `t`, then `e`. All four sentences match both prefixes. Frequency puts `tea` first, and alphabetical order puts `teal` and `team` ahead of `tent`. Each query returns `["tea", "teal", "team"]`.
2. Enter `a`. Prefix `tea` drops `tent`, so the suggestions stay the same. Enter `m` next. Only `team` matches, so the result is `["team"]`.
3. Enter `#` to save the sentence. It returns `[]`, raises the frequency of `team` to three, and clears the prefix. Enter `t` again to get `["tea", "team", "teal"]`.

## Common mistakes

- Update the frequency at every prefix node on `#` so shorter prefixes see the new ranking.
- Keep buffering after the first failed trie lookup so `#` can save the full sentence.
- Apply the lexicographic tie-break before taking the first three suggestions.
