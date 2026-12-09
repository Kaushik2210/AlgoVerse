class Solution:
    def minCut(self, s: str) -> int:
        n = len(s)
        if not n:
            return 0

        cuts = [length - 1 for length in range(n + 1)]

        def expand(left: int, right: int) -> None:
            while left >= 0 and right < n and s[left] == s[right]:
                cuts[right + 1] = min(cuts[right + 1], cuts[left] + 1)
                left -= 1
                right += 1

        for center in range(n):
            expand(center, center)
            expand(center, center + 1)

        return cuts[n]
