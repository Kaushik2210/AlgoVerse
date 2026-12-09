from typing import List


class Solution:
    def triangleNumber(self, nums: List[int]) -> int:
        sides = sorted(value for value in nums if value > 0)
        n = len(sides)
        count = 0
        for k in range(n - 1, 1, -1):
            if sides[k - 2] + sides[k - 1] <= sides[k]:
                continue
            i, j = 0, k - 1
            while i < j:
                if sides[i] + sides[j] > sides[k]:
                    # sides[i..j-1] paired with sides[j] all work too,
                    # since they're all >= sides[i].
                    count += j - i
                    j -= 1
                else:
                    i += 1
        return count
