from typing import List


class Solution:
    def candy(self, ratings: List[int]) -> int:
        if not ratings:
            return 0

        total = 1
        rise = fall = peak_rise = 0
        for i in range(1, len(ratings)):
            if ratings[i] > ratings[i - 1]:
                rise += 1
                fall = 0
                peak_rise = rise
                total += rise + 1
            elif ratings[i] == ratings[i - 1]:
                rise = fall = peak_rise = 0
                total += 1
            else:
                rise = 0
                fall += 1
                total += fall
                if fall > peak_rise:
                    total += 1

        return total
