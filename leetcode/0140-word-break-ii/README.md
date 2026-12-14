# 140. Word Break II

**Commonly asked at:** Amazon, Google

Given a string `s` and a dictionary of strings `wordDict`, add spaces in `s` to construct every possible sentence where each word is a valid dictionary word. Return all such sentences, in any order.

**Example 1:**
```
Input: s = "catsanddog", wordDict = ["cat","cats","and","sand","dog"]
Output: ["cats and dog","cat sand dog"]
```

**Example 2:**
```
Input: s = "pineapplepenapple", wordDict = ["apple","pen","applepen","pine","pineapple"]
Output: ["pine apple pen apple","pineapple pen apple","pine applepen apple"]
```

**Example 3:**
```
Input: s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
Output: []
```

**Constraints:**
- 1 <= s.length <= 20
- 1 <= wordDict.length <= 1000
- wordDict[i] and s consist of only lowercase English letters
- All the strings of wordDict are unique

## Approach

Build a graph of legal word boundaries, working from the end of the string toward the start. At a start index, try dictionary word lengths that fit. Keep a matching edge only when its end is the end of the string or already has a valid continuation.

Enumerate paths through those saved edges. Keep the words on the current path and join them into a sentence only when the path consumes the entire string. The graph stores possible continuations once without storing all completed suffix sentences.

**Time complexity:** O(W + n * L^2 + C) expected, where W is the total dictionary length, L is the longest usable word length, and C is the total length of returned sentences. The graph build tries at most L lengths per index and each slice takes O(L).
**Space complexity:** O(d + n + E * L) excluding returned sentences, where d is the dictionary size and E is the number of saved edges. Java and C++ store only end indices on edges and append the corresponding text to a single mutable sentence buffer. The C++ dictionary owns its word copies.

## Walkthrough

For `"bluebirdsong"` and `["blue","bird","bluebird","song"]`, first record that `song` connects index 8 to the end. Then record that `bird` connects index 4 to 8. At index zero, both `blue` and `bluebird` have viable continuations. The two paths yield `"blue bird song"` and `"bluebird song"`.

## Common mistakes

- A matching word is useful only if the suffix after it can finish.
- Keep every viable word at a boundary, even when a shorter word also matches.
- Insert spaces when joining the finished word list, so no space follows the last word.

## Follow-ups

- *Memoize by start index:* cache all sentences for each suffix.
- *Run Word Break I first:* if the string cannot be segmented, return at once, avoiding exponential work on dead ends.
