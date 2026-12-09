from collections import deque
from typing import List


class Solution:
    def findDiagonalOrder(self, nums: List[List[int]]) -> List[int]:
        if not nums:
            return []

        pending = deque([(0, 0)])
        result = []
        while pending:
            row, col = pending.popleft()
            result.append(nums[row][col])
            if col == 0 and row + 1 < len(nums):
                pending.append((row + 1, 0))
            if col + 1 < len(nums[row]):
                pending.append((row, col + 1))

        return result
