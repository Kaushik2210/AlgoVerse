import heapq
from typing import List


class Solution:
    def minMeetingRooms(self, intervals: List[List[int]]) -> int:
        room_ends = []
        for start, end in sorted(intervals, key=lambda interval: interval[0]):
            if room_ends and room_ends[0] <= start:
                heapq.heapreplace(room_ends, end)
            else:
                heapq.heappush(room_ends, end)
        return len(room_ends)
