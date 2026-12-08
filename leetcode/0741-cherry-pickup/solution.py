from typing import List

NEG = float("-inf")


class Solution:
    def cherryPickup(self, grid: List[List[int]]) -> int:
        n = len(grid)

        # dp[r1][r2] = best total cherries for two paths both having taken
        # t steps, currently at rows r1 and r2 (columns are t - r1, t - r2).
        dp = [[NEG] * n for _ in range(n)]
        dp[0][0] = grid[0][0]

        for t in range(1, 2 * n - 1):
            new_dp = [[NEG] * n for _ in range(n)]
            reachable = False
            low = max(0, t - n + 1)
            high = min(n - 1, t)
            for r1 in range(low, high + 1):
                c1 = t - r1
                if grid[r1][c1] == -1:
                    continue
                for r2 in range(r1, high + 1):
                    c2 = t - r2
                    if grid[r2][c2] == -1:
                        continue

                    best = NEG
                    for pr1 in (r1 - 1, r1):
                        for pr2 in (r2 - 1, r2):
                            if pr1 < 0 or pr2 < 0:
                                continue
                            if dp[pr1][pr2] > best:
                                best = dp[pr1][pr2]

                    if best == NEG:
                        continue

                    value = grid[r1][c1]
                    if r1 != r2:
                        value += grid[r2][c2]
                    new_dp[r1][r2] = new_dp[r2][r1] = best + value
                    reachable = True

            if not reachable:
                return 0
            dp = new_dp

        result = dp[n - 1][n - 1]
        return max(result, 0)
