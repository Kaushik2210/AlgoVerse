from typing import List


class Solution:
    def plusOne(self, digits: List[int]) -> List[int]:
        result = digits.copy()
        for i in range(len(result) - 1, -1, -1):
            if result[i] < 9:
                result[i] += 1
                return result
            result[i] = 0
        return [1] + result
