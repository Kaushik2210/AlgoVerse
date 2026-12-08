from typing import List


class Solution:
    def maxUncrossedLines(self, nums1: List[int], nums2: List[int]) -> int:
        if len(nums2) > len(nums1):
            nums1, nums2 = nums2, nums1
        dp = [0] * (len(nums2) + 1)

        for value in nums1:
            diagonal = 0
            for j, other in enumerate(nums2, start=1):
                above = dp[j]
                dp[j] = diagonal + 1 if value == other else max(above, dp[j - 1])
                diagonal = above

        return dp[-1]
