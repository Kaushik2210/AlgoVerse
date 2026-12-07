from typing import List
from collections import Counter
from heapq import nsmallest


class Solution:
    def topKFrequent(self, words: List[str], k: int) -> List[str]:
        counts = Counter(words)
        # higher count first; on a tie, lexicographically smaller word first
        return nsmallest(k, counts, key=lambda word: (-counts[word], word))
