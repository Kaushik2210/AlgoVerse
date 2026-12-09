from typing import List
from functools import lru_cache


class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> List[str]:
        words = set(wordDict)
        lengths = sorted({len(word) for word in words if word})
        stops = [[] for _ in range(len(s) + 1)]

        for start in range(len(s) - 1, -1, -1):
            for length in lengths:
                end = start + length
                if end > len(s):
                    break
                if end == len(s) or stops[end]:
                    token = s[start:end]
                    if token in words:
                        stops[start].append((end, token))

        result = []
        path = []

        def collect(start: int) -> None:
            if start == len(s):
                result.append(" ".join(path))
                return
            for end, token in stops[start]:
                path.append(token)
                collect(end)
                path.pop()

        collect(0)
        return result
