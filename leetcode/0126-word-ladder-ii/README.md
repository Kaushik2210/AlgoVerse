# 126. Word Ladder II

**Commonly asked at:** Amazon, Meta

A transformation sequence from `beginWord` to `endWord` using a dictionary `wordList` is a sequence `beginWord -> s1 -> s2 -> ... -> sk` where each adjacent pair of words differs by exactly one letter, every intermediate word `s1...sk` exists in `wordList` (`beginWord` does not need to), and `sk == endWord`. Given `beginWord`, `endWord`, and `wordList`, return **all** the shortest such transformation sequences as a list of word-lists. If no sequence exists, return an empty list.

**Example 1:**
```
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]
Explanation: There are 2 shortest transformation sequences, both length 5.
```

**Example 2:**
```
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
Output: []
Explanation: endWord "cog" is not in wordList, so no valid sequence exists.
```

**Constraints:**
- 1 <= beginWord.length <= 5
- endWord.length == beginWord.length
- 1 <= wordList.length <= 5000
- wordList[i].length == beginWord.length
- beginWord, endWord, and wordList[i] consist of lowercase English letters
- beginWord != endWord
- All words in wordList are unique

## Approach

Finding *a* shortest path is a straightforward BFS (that's problem 127). Finding *all* shortest paths needs a bit more bookkeeping, done in two phases.

**Phase 1 — BFS layer by layer, recording parents.** Do a standard BFS from `beginWord`, but process it **one full layer (BFS level) at a time** rather than word by word, and for every word discovered, record which word(s) in the *previous* layer could reach it — its `parents` map. The critical subtlety: a word must only be marked "visited" (removed from the candidate word set) after its *entire* layer finishes processing, not immediately when first reached. This matters because two different words in the same layer might both be able to reach the same word in the next layer — both are valid shortest-path parents, and removing the candidate word too early (after only one predecessor claims it) would silently drop that second valid parent link. So: collect all `(child, parent)` edges found while expanding the current layer into a temporary set first, then after the whole layer is done, merge those into the permanent `parents` map and remove the newly-discovered children from the pool of remaining candidate words all at once.

Stop the BFS as soon as `endWord` is found in the layer just processed — going further would only find longer (non-shortest) paths.

**Phase 2 — reconstruct shortest ladders.** Start at `endWord` and follow the recorded parents back toward `beginWord`. In Python, an explicit stack holds an iterator over each active word's parents. Append a parent to the current reverse path when descending, and pop the word when its parent iterator is exhausted. When a branch reaches `beginWord`, emit the completed ladder in forward order. Java and C++ use recursive backtracking over the same parent map.

If BFS never reaches `endWord`, return an empty list.

**Python time complexity:** O(N × L² × 26 + S), where N is the dictionary size, L is the word length, and S is the total number of word entries across all returned ladders. BFS tries 26 letters at each position and constructs and hashes each candidate in O(L). Reconstruction spends O(S) time enumerating and emitting the paths.

**Python space complexity:** O(N + E + D) auxiliary space when counting references to the input words, where E is the number of recorded shortest-path parent edges and D is the maximum active path length. The output holds O(S) word references.

## Walkthrough

From `hit`, use the dictionary `[hot, dot, dog, lot, log, cog]` and aim for `cog`.

```text
layer 0    hit
layer 1    hot
layer 2    dot, lot
layer 3    dog, log
layer 4    cog
```

While expanding layer 3, both `dog` and `log` reach `cog`. Record both parents before removing `cog` from the candidates. Backtracking then yields `hit -> hot -> dot -> dog -> cog` and `hit -> hot -> lot -> log -> cog`.

## Common mistakes

- Finish the entire BFS layer where the target is found. Another parent in that layer can contribute a second shortest path.
- Keep all parent edges that lead to a word at its earliest distance. Reconstruct paths from those edges.

## Pitfall

Finishing as soon as the first edge reaches the target loses shortest paths. Finish expanding the current layer, then stop the BFS.
