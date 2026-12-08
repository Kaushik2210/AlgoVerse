from typing import List


class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        if not strs:
            return ""

        first = strs[0]
        end = len(first)
        for i in range(1, len(strs)):
            word = strs[i]
            limit = min(end, len(word))
            matched = 0
            while matched < limit and first[matched] == word[matched]:
                matched += 1
            end = matched
            if end == 0:
                return ""

        return first[:end]
