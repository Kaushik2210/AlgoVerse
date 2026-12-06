from typing import List


class Solution:
    def findMinArrowShots(self, points: List[List[int]]) -> int:
        if not points:
            return 0

        points.sort(key=lambda p: p[1])

        arrows = 1
        arrow_pos = points[0][1]

        for i in range(1, len(points)):
            start, end = points[i]
            if start > arrow_pos:
                arrows += 1
                arrow_pos = end

        return arrows
