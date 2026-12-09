from typing import List


class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        kept = 0
        end_of_last = float("-inf")
        for start, end in sorted(intervals, key=lambda interval: interval[1]):
            if start >= end_of_last:
                kept += 1
                end_of_last = end
        return len(intervals) - kept
