from math import gcd
from typing import List


class Solution:
    def maxPoints(self, points: List[List[int]]) -> int:
        best = 0
        for i, (x, y) in enumerate(points):
            if len(points) - i <= best:
                break

            directions = {}
            duplicates = 1
            busiest = 0
            for j in range(i + 1, len(points)):
                dx, dy = points[j][0] - x, points[j][1] - y
                if dx == 0 and dy == 0:
                    duplicates += 1
                    continue
                if dx == 0:
                    key = (0, 1)
                else:
                    divisor = gcd(dx, dy)
                    if dx < 0:
                        divisor = -divisor
                    key = (dx // divisor, dy // divisor)
                directions[key] = directions.get(key, 0) + 1
                busiest = max(busiest, directions[key])

            best = max(best, busiest + duplicates)

        return best
