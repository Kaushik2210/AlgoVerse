from collections import deque


class HitCounter:
    def __init__(self):
        self.hits = deque()
        self.total = 0

    def _expire(self, timestamp: int) -> None:
        while self.hits and self.hits[0][0] <= timestamp - 300:
            _, count = self.hits.popleft()
            self.total -= count

    def hit(self, timestamp: int) -> None:
        self._expire(timestamp)
        if self.hits and self.hits[-1][0] == timestamp:
            self.hits[-1][1] += 1
        else:
            self.hits.append([timestamp, 1])
        self.total += 1

    def getHits(self, timestamp: int) -> int:
        self._expire(timestamp)
        return self.total
