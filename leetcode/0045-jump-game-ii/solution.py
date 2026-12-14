from typing import List


class Solution:
    def jump(self, nums: List[int]) -> int:
        jumps = 0
        current_end = 0
        farthest = 0
        last = len(nums) - 1

        for i in range(last):
            farthest = max(farthest, i + nums[i])

            if i == current_end:
                if farthest == current_end:
                    return -1
                jumps += 1
                current_end = farthest
                if current_end >= last:
                    break

        return jumps
