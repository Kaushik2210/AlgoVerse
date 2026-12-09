# 127. Word Ladder

**Commonly asked at:** Amazon, LinkedIn, Meta, Snapchat

You're given a `beginWord`, an `endWord`, and a dictionary `wordList`. Find the length of the shortest transformation sequence from `beginWord` to `endWord`, where each step changes exactly one letter, and every intermediate word (including `endWord`) must exist in `wordList`. If no such sequence exists, return 0.

**Example 1:**
```
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: 5
Explanation: "hit" -> "hot" -> "dot" -> "dog" -> "cog", 5 words in the sequence
```

**Example 2:**
```
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
Output: 0
Explanation: endWord "cog" is not in wordList, so no valid sequence exists
```

**Constraints:**
- 1 <= beginWord.length <= 10
- endWord.length == beginWord.length
- 1 <= wordList.length <= 5000
- All words consist of lowercase English letters

## Approach

Each word is a node, and there's an edge between two words if they differ by exactly one letter. The question "shortest sequence of single-letter swaps" is then just "shortest path between two nodes in an unweighted graph", which is exactly what BFS is built for — BFS explores level by level, so the first time it reaches `endWord` is guaranteed to be via the shortest path.

Generate neighbors by changing one character at a time and looking up the resulting word in a set. This avoids scanning the entire dictionary for each word.

The Python solution uses bidirectional BFS. Confirm that `endWord` is in the dictionary, then start one frontier at each endpoint. Expand one complete level from the smaller frontier. For each candidate, first check whether it belongs to the opposite frontier. If so, the two searches have met. Otherwise, enqueue it only if it is still unseen, and remove it from the unseen set immediately.

After expanding `d` complete levels across both ends, a crossing edge gives a sequence of `d + 2` words. Each frontier is one distance layer from its own endpoint. The first crossing is shortest because any shorter connection would already have been encountered on an earlier layer. If either frontier becomes empty, return zero.

**Time complexity:** O(N * L^2) worst case. An expanded word has O(L) substitutions for a fixed alphabet, and constructing and hashing a candidate costs O(L).

**Space complexity:** O(N * L) for the dictionary and frontiers.

## Walkthrough

Use `beginWord = "hit"`, `endWord = "cog"`, and `["hot","dot","dog","lot","log","cog"]`. The search starts at `{hit}` and `{cog}`. Expanding `hit` gives `{hot}`. Expanding `hot` gives `{dot, lot}`. The other frontier is now smaller, so expand `cog` to `{dog, log}`. The next expansion joins the two frontiers through `dog -> dot` or `log -> lot`.

The sequence `hit -> hot -> dot -> dog -> cog` has five words.

## Common mistakes

- Count both endpoints in the answer.
- Check the opposite frontier before consulting the unseen set. Its words have already been removed from that set.
- Expand a complete level before choosing a side again.

## Follow-ups

- *Return all shortest paths* (LeetCode 126): record each word's parents by level.
