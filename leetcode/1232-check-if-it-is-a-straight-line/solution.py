from typing import List


class Solution:
    def checkStraightLine(self, coordinates: List[List[int]]) -> bool:
        x0, y0 = coordinates[0]
        direction = None
        for x, y in coordinates:
            dx, dy = x - x0, y - y0
            if dx == dy == 0:
                continue
            if direction is None:
                direction = dx, dy
            elif direction[0] * dy != direction[1] * dx:
                return False
        return True
