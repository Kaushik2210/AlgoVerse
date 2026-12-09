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

Treat words as vertices and run breadth-first search from the starting word. Index dictionary words by patterns that replace one letter with a wildcard. For example, `h*t` connects `hit` and `hot`. Only words from the dictionary and one position away are considered as new states.

While expanding a layer, record every edge to an unseen word as a shortest-path parent edge. Keep those words eligible until the whole layer ends so two parents can discover the same child. Then remove the discovered words and drop all wildcard buckets scanned by that layer. Every previously unseen word in those buckets already received its earliest distance.

Once the target is found, finish the current layer and stop. Trace recorded parents back to the starting word with an explicit stack.

**Python time complexity:** O(N * L^2 + E + S) for N dictionary words of length L under the fixed lowercase alphabet, where E is the number of parent edges and S is the total number of word entries emitted. Each wildcard bucket can be scanned by at most 26 words before being retired.
**Python space complexity:** O(N * L^2 + E) auxiliary space for wildcard keys, parent edges, and traversal state, excluding output.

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

## Follow-ups

- *Two phases:* a breadth-first search records each word's distance and parents, then a backtracking pass rebuilds only the shortest paths.
- *Speed-up:* searching from both ends cuts the explored frontier substantially.
