class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        moves = m + n - 2
        choose = min(m, n) - 1
        paths = 1
        for i in range(1, choose + 1):
            paths = paths * (moves - choose + i) // i
        return paths
