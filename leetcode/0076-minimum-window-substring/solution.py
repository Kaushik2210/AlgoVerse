from collections import Counter


class Solution:
    def minWindow(self, s: str, t: str) -> str:
        if not t or len(t) > len(s):
            return ""

        balance = Counter(t)
        missing = len(t)
        start = best_start = 0
        best_length = len(s) + 1

        for end, char in enumerate(s):
            if char in balance:
                if balance[char] > 0:
                    missing -= 1
                balance[char] -= 1

            while missing == 0:
                length = end - start + 1
                if length < best_length:
                    best_start, best_length = start, length
                    if length == len(t):
                        return s[start:end + 1]

                outgoing = s[start]
                if outgoing in balance:
                    balance[outgoing] += 1
                    if balance[outgoing] > 0:
                        missing += 1
                start += 1

        if best_length > len(s):
            return ""
        return s[best_start:best_start + best_length]
