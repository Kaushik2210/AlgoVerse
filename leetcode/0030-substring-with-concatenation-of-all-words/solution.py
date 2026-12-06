from collections import Counter
from typing import List


class Solution:
    def findSubstring(self, s: str, words: List[str]) -> List[int]:
        if not s or not words:
            return []

        word_len = len(words[0])
        window_len = word_len * len(words)
        if window_len > len(s):
            return []

        required = Counter(words)
        result = []

        for offset in range(word_len):
            seen = Counter()
            left = offset
            for right in range(offset, len(s) - word_len + 1, word_len):
                end = right + word_len
                chunk = s[right:end]
                if chunk not in required:
                    seen.clear()
                    left = end
                    continue

                seen[chunk] += 1
                while seen[chunk] > required[chunk]:
                    outgoing = s[left:left + word_len]
                    seen[outgoing] -= 1
                    left += word_len

                if end - left == window_len:
                    result.append(left)

        return result
