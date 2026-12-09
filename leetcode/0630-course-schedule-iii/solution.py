import heapq
from typing import List


class Solution:
    def scheduleCourse(self, courses: List[List[int]]) -> int:
        longest_first = []
        days = 0
        for duration, deadline in sorted(courses, key=lambda course: course[1]):
            if days + duration <= deadline:
                heapq.heappush(longest_first, -duration)
                days += duration
            elif longest_first and duration < -longest_first[0]:
                removed = -heapq.heapreplace(longest_first, -duration)
                days += duration - removed
        return len(longest_first)
