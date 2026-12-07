from typing import List


class Solution:
    def maxProduct(self, words: List[str]) -> int:
        longest = {}
        for word in words:
            mask = 0
            for ch in word:
                mask |= 1 << (ord(ch) - ord('a'))
            longest[mask] = max(longest.get(mask, 0), len(word))

        groups = list(longest.items())
        best = 0
        for i, (mask, length) in enumerate(groups):
            for j in range(i + 1, len(groups)):
                other_mask, other_length = groups[j]
                if mask & other_mask == 0:
                    best = max(best, length * other_length)

        return best
