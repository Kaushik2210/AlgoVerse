from collections import OrderedDict


class Solution:
    def lengthOfLongestSubstringKDistinct(self, s: str, k: int) -> int:
        if k <= 0:
            return 0

        recent = OrderedDict()
        left = best = 0
        for right, char in enumerate(s):
            recent[char] = right
            recent.move_to_end(char)
            if len(recent) > k:
                _, last_index = recent.popitem(last=False)
                left = last_index + 1
            best = max(best, right - left + 1)

        return best
