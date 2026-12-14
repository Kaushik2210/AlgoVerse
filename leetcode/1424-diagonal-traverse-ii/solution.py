from collections import deque
from typing import List


class Solution:
    def findDiagonalOrder(self, nums: List[List[int]]) -> List[int]:
        result: list[int] = []
        pending: deque[tuple[list[int], int]] = deque()
        next_row = 0
        while next_row < len(nums) or pending:
            if next_row < len(nums):
                row = nums[next_row]
                if row:
                    pending.appendleft((row, 0))
                next_row += 1

            for _ in range(len(pending)):
                row, col = pending.popleft()
                result.append(row[col])
                if col + 1 < len(row):
                    pending.append((row, col + 1))
        return result
