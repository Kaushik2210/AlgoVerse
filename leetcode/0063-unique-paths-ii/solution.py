from typing import List


class Solution:
    def uniquePathsWithObstacles(self, obstacleGrid: List[List[int]]) -> int:
        cols = len(obstacleGrid[0])
        paths = [0] * cols
        paths[0] = 1
        for row in obstacleGrid:
            for col, blocked in enumerate(row):
                if blocked:
                    paths[col] = 0
                elif col > 0:
                    paths[col] += paths[col - 1]
        return paths[-1]
