# 139. Word Break

**Commonly asked at:** Amazon, Google, Meta, Bloomberg

You're given a string `s` and a list of words `wordDict`. Determine if `s` can be split into a sequence of one or more words from `wordDict`, where the same word can be reused as many times as needed.

**Example 1:**
```
Input: s = "leetcode", wordDict = ["leet","code"]
Output: true
Explanation: "leetcode" splits into "leet" + "code"
```

**Example 2:**
```
Input: s = "applepenapple", wordDict = ["apple","pen"]
Output: true
Explanation: "apple" + "pen" + "apple", reusing "apple"
```

**Example 3:**
```
Input: s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
Output: false
Explanation: no combination of the dictionary words covers the whole string
```

**Constraints:**
- 1 <= s.length <= 300
- 1 <= wordDict.length <= 1000
- All strings consist of lowercase English letters

## Approach

The brute-force instinct is to try every way of cutting the string into pieces and check if each piece is a dictionary word — but that's exponential, since at every position you could choose to cut or not.

The key insight: whether the string starting at some position can be fully broken up doesn't depend on how you got there, only on where you are. So define `dp[i]` as "can the prefix `s[0:i]` be fully broken into dictionary words?" `dp[0]` is `True` — the empty prefix needs no words at all. For every later position `i`, `dp[i]` is `True` if there's some earlier cut point `j` where `dp[j]` is already `True` *and* the chunk `s[j:i]` is a word in the dictionary. That means you found a valid word ending exactly at `i`, glued onto an already-valid prefix ending at `j`.

Build this up left to right. The Python version tries only lengths present in the dictionary. For each end index `i` and candidate length `L`, the only possible start is `i - L`. If that start is reachable and the slice belongs to the dictionary set, mark `dp[i]` and move on. Java and C++ check every earlier cut point. All three versions return `dp[n]`.

**Python time complexity:** O(W + n · ΣL) expected, where `W` is the total dictionary length and `ΣL` sums the distinct positive word lengths. Each attempted slice and its first hash can cost O(L). For example, a one-letter dictionary requires at most one slice per text character.

**Python auxiliary space:** O(n + d + u + M), where `d` is the number of distinct dictionary words, `u` is the number of distinct word lengths, and `M` is the maximum word length. The set references the input strings and each membership check can create a temporary slice of up to `M` characters.

## Walkthrough

`s = "applepenapple"`, words `apple`, `pen`

```
prefix length 0    reachable
length 5           "apple"
length 8           + "pen"
length 13          + "apple" -> true
```

## Common mistakes

- Matching the longest word greedily fails. Words may also be reused.
- Require the prefix before each matching dictionary word to be segmentable. Finding a valid suffix alone leaves the earlier characters unresolved.

## Follow-ups

- *Avoid building slices:* use a trie to walk forward from each reachable cut and stop when a prefix has no matching edge.
- *Return every sentence* (LeetCode 140): memoised backtracking, with possibly exponential output.
