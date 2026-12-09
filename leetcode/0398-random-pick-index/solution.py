import random
from collections import defaultdict
from typing import List


class Solution:
    def __init__(self, nums: List[int]):
        positions = defaultdict(list)
        for i, value in enumerate(nums):
            positions[value].append(i)
        self.positions = dict(positions)

    def pick(self, target: int) -> int:
        matches = self.positions.get(target)
        return random.choice(matches) if matches else -1
