from bisect import bisect_left
from heapq import merge


class MyCalendarTwo:
    def __init__(self):
        self.bookings = []
        self.overlaps = []

    def book(self, start: int, end: int) -> bool:
        i = bisect_left(self.overlaps, (start,))
        if i and self.overlaps[i - 1][1] > start:
            return False
        if i < len(self.overlaps) and self.overlaps[i][0] < end:
            return False

        added = []
        for a, b in self.bookings:
            if a >= end:
                break
            left, right = max(start, a), min(end, b)
            if left < right:
                added.append((left, right))

        if added:
            self.overlaps = list(merge(self.overlaps, added))
        self.bookings.insert(bisect_left(self.bookings, (start, end)), (start, end))
        return True
