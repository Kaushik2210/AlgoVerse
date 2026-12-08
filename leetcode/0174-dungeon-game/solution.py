from typing import List


class Solution:
    def calculateMinimumHP(self, dungeon: List[List[int]]) -> int:
        cols = len(dungeon[0])
        need = [float("inf")] * (cols + 1)
        need[cols - 1] = 1

        for row in reversed(dungeon):
            for col in range(cols - 1, -1, -1):
                need[col] = max(1, min(need[col], need[col + 1]) - row[col])

        return need[0]
