from collections import deque
from typing import List


class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        dependents = [[] for _ in range(numCourses)]
        remaining = [0] * numCourses
        for course, prereq in prerequisites:
            dependents[prereq].append(course)
            remaining[course] += 1

        ready = deque(course for course, count in enumerate(remaining) if count == 0)
        completed = 0
        while ready:
            course = ready.popleft()
            completed += 1
            for dependent in dependents[course]:
                remaining[dependent] -= 1
                if remaining[dependent] == 0:
                    ready.append(dependent)

        return completed == numCourses
