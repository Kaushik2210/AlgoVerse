from functools import cache
from itertools import accumulate


class Solution:
    def isScramble(self, s1: str, s2: str) -> bool:
        if len(s1) != len(s2):
            return False

        alphabet = set(s1) | set(s2)
        counts = [
            (list(accumulate((char == letter for char in s1), initial=0)),
             list(accumulate((char == letter for char in s2), initial=0)))
            for letter in alphabet
        ]

        @cache
        def search(i: int, j: int, length: int) -> bool:
            if any(a[i + length] - a[i] != b[j + length] - b[j] for a, b in counts):
                return False
            if s1[i:i + length] == s2[j:j + length]:
                return True

            for left in range(1, length):
                right = length - left
                if search(i, j, left) and search(i + left, j + left, right):
                    return True
                if search(i, j + right, left) and search(i + left, j, right):
                    return True
            return False

        return search(0, 0, len(s1))
