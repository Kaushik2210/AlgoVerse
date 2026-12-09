from typing import List


class Solution:
    def partition(self, s: str) -> List[List[str]]:
        result = []
        path = []
        n = len(s)

        palindrome = [[False] * n for _ in range(n)]
        for start in range(n - 1, -1, -1):
            for end in range(start, n):
                palindrome[start][end] = s[start] == s[end] and (
                    end - start < 2 or palindrome[start + 1][end - 1]
                )

        def backtrack(start: int) -> None:
            if start == n:
                result.append(path[:])
                return
            for end in range(start + 1, n + 1):
                if palindrome[start][end - 1]:
                    path.append(s[start:end])
                    backtrack(end)
                    path.pop()

        backtrack(0)
        return result
