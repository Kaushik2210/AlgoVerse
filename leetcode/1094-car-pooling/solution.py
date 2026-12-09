from collections import defaultdict
from typing import List


class Solution:
    def carPooling(self, trips: List[List[int]], capacity: int) -> bool:
        changes = defaultdict(int)
        for passengers, pickup, dropoff in trips:
            changes[pickup] += passengers
            changes[dropoff] -= passengers

        aboard = 0
        for stop in sorted(changes):
            aboard += changes[stop]
            if aboard > capacity:
                return False
        return True
