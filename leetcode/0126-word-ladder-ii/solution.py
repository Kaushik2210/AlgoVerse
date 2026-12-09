from collections import defaultdict
from typing import List


class Solution:
    def findLadders(self, beginWord: str, endWord: str, wordList: List[str]) -> List[List[str]]:
        unseen = set(wordList)
        if endWord not in unseen:
            return []
        if beginWord == endWord:
            return [[beginWord]]
        unseen.discard(beginWord)

        def patterns(word: str):
            for i in range(len(word)):
                yield word[:i] + "*" + word[i + 1:]

        buckets = defaultdict(list)
        for word in unseen:
            for pattern in patterns(word):
                buckets[pattern].append(word)

        parents = defaultdict(list)
        layer = {beginWord}
        while layer:
            next_layer = set()
            scanned = set()
            for word in layer:
                for pattern in patterns(word):
                    if pattern in buckets:
                        scanned.add(pattern)
                        for neighbor in buckets[pattern]:
                            if neighbor in unseen:
                                parents[neighbor].append(word)
                                next_layer.add(neighbor)

            if endWord in next_layer:
                break

            unseen.difference_update(next_layer)
            for pattern in scanned:
                del buckets[pattern]
            layer = next_layer
        else:
            return []

        results = []
        path = [endWord]
        stack = [iter(parents[endWord])]
        while stack:
            parent = next(stack[-1], None)
            if parent is None:
                stack.pop()
                path.pop()
            elif parent == beginWord:
                results.append([beginWord, *reversed(path)])
            else:
                path.append(parent)
                stack.append(iter(parents[parent]))
        return results
