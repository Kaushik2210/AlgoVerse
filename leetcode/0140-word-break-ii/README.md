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

This is Word Break (139) taken one step further — instead of just answering yes/no, you have to actually produce every valid segmentation. The natural approach is recursion: for a given suffix of `s`, try every prefix that matches a dictionary word, and for each match recursively break the rest of the string, then glue the matched word onto the front of every sentence that recursion returns.

The naive version of that recursion re-solves the same suffix over and over (e.g. with heavy overlap like "aaaa..." against a dictionary of short words), and the number of sentences can blow up exponentially, so a plain recursive solution without caching times out on adversarial inputs. The fix is memoization: cache the list of sentences for each starting index so a suffix is only ever broken down once, no matter how many different paths lead to it.

Base case: an empty suffix produces one sentence — the empty sentence `[""]`, which lets the "glue a word onto the front" logic work uniformly even for the last word (avoids special-casing joining with a space at the boundary). For a non-empty suffix starting at index `i`, try every dictionary word that matches as a prefix starting at `i`; for each match, recursively get the sentences for the rest of the string, and for each of those sentences prepend the matched word (with a space if the rest of the sentence isn't empty). Memoize on `i` and return the final list for `i = 0`.

**Python time complexity:** O(W + n³ + C) expected, where `W` is the total dictionary length, `n` is the input string length, and `C` is the total number of characters in all the sentences built for memoized suffixes, including the returned sentences. Memoization expands each start index once. Trying every end index can still cost O(n³) for slicing and hashing candidate words, even when no full sentence exists.

**Python space complexity:** O(d + n + C) including the output, where `d` is the number of dictionary entries. The dictionary set references the input strings, each of at most `n + 1` suffix states stores a result list, and each cached sentence uses space proportional to its length. The recursion can reach O(n) frames.

## Walkthrough

Use `s = "bluebirdsong"` and `wordDict = ["blue", "bird", "bluebird", "song"]`. The first dictionary prefix encountered is `"blue"`. From index `4`, the prefix `"bird"` advances the search to index `8`.

At index `8`, the word `"song"` reaches the end, where the base case returns `[""]`. The method caches `["song"]` at index `8` and joins it to `"bird"`, then to `"blue"`. The root call later finds `"bluebird"` and reuses the cached sentence at index `8`.

The method returns `["blue bird song", "bluebird song"]`.

## Common mistakes

- Return `[""]` at the end of the string so the preceding recursive call has one suffix to join.
- Keep trying longer prefixes after finding a dictionary match. Both `"blue"` and `"bluebird"` lead to complete sentences.
- Insert a space only when the returned suffix has text so each sentence ends at its final word.
