from itertools import combinations
from typing import List


class Solution:
    def minNumberOfSemesters(self, n: int, relations: List[List[int]], k: int) -> int:
        # prereq[c] = bitmask of every course that must be completed before
        # course c (courses are 0-indexed here internally)
        prereq = [0] * n
        for a, b in relations:
            prereq[b - 1] |= 1 << (a - 1)

        full = (1 << n) - 1
        INF = float('inf')
        dp = [INF] * (1 << n)
        dp[0] = 0

        for mask in range(1 << n):
            if dp[mask] == INF:
                continue

            # Courses not yet taken whose prerequisites are fully satisfied
            # by the courses already taken in this mask.
            available = 0
            for c in range(n):
                if mask & (1 << c):
                    continue
                if (prereq[c] & mask) == prereq[c]:
                    available |= 1 << c

            if available == 0:
                continue

            # Taking an extra available course cannot delay any later course.
            next_semester = dp[mask] + 1
            if available.bit_count() <= k:
                new_mask = mask | available
                dp[new_mask] = min(dp[new_mask], next_semester)
                continue

            course_bits = [1 << c for c in range(n) if available & (1 << c)]
            for choices in combinations(course_bits, k):
                new_mask = mask | sum(choices)
                dp[new_mask] = min(dp[new_mask], next_semester)

        return dp[full]
