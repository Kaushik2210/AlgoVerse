from typing import List


class Solution:
    def countSmaller(self, nums: List[int]) -> List[int]:
        rank = {value: i for i, value in enumerate(sorted(set(nums)), 1)}
        tree = [0] * (len(rank) + 1)
        result = [0] * len(nums)

        for i in range(len(nums) - 1, -1, -1):
            index = rank[nums[i]]
            prefix = index - 1
            while prefix > 0:
                result[i] += tree[prefix]
                prefix -= prefix & -prefix

            while index < len(tree):
                tree[index] += 1
                index += index & -index

        return result
