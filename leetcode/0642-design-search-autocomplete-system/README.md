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

Keep the sentence frequencies in one global map. In Python, each trie node keeps its three best sentences, ordered by descending frequency and then ascending spelling.

Completing a sentence increases only its own frequency. At every prefix on its path, reconsider the old top three and that sentence. Every other sentence outside the old top three keeps the same rank relative to those three, so it cannot enter the new list. Sorting at most four candidates is enough. This also handles a previously unranked sentence gaining enough frequency to enter the top three.

For an ordinary character, append it to the current input buffer and advance one trie edge if possible. Return a copy of that node's suggestions. If there is no edge, continue buffering the remaining characters so that `#` can save the complete new sentence. On `#`, join the buffer, update the frequency and prefix nodes, and reset the search.

**Python time complexity:** O(1) amortized per ordinary keystroke. Saving a sentence of length `L` takes O(L · M) expected, where `M` is the maximum stored sentence length and accounts for tied lexicographic comparisons. Each prefix ranks at most four candidates.

**Python space complexity:** O(S + L) for the trie, frequencies, and current buffer, where `S` is the total length of stored distinct sentences. Each node holds at most three sentence references.

## Walkthrough

Start with sentences `["tea", "team", "teal", "tent"]` and frequencies `[3, 2, 2, 2]`. Enter the characters in `team#t` in order.

1. Enter `t`, then `e`. All four sentences match both prefixes. Frequency puts `tea` first, and alphabetical order puts `teal` and `team` ahead of `tent`. Each query returns `["tea", "teal", "team"]`.
2. Enter `a`. Prefix `tea` drops `tent`, so the suggestions stay the same. Enter `m` next. Only `team` matches, so the result is `["team"]`.
3. Enter `#` to save the sentence. It returns `[]`, raises the frequency of `team` to three, and clears the prefix. Enter `t` again to get `["tea", "team", "teal"]`.

## Common mistakes

- Refresh the ranking at every prefix on `#`. The new frequency can put the sentence into the top three for a shorter prefix.
- Keep buffering after the first failed trie lookup so `#` can save the full sentence.
- Apply the lexicographic tie-break before taking the first three suggestions.

## Follow-ups

- *Trie with counts:* each node can keep its subtree's sentences so a lookup only sorts a limited list.
- *The `#` character* ends a sentence and commits it to history, then resets the typed prefix.
