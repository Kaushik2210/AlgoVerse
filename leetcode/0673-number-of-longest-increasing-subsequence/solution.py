from typing import List


class Solution:
    def findNumberOfLIS(self, nums: List[int]) -> int:
        rank = {value: i for i, value in enumerate(sorted(set(nums)), 1)}
        tree = [(0, 0)] * (len(rank) + 1)

        def merge(first: tuple[int, int], second: tuple[int, int]) -> tuple[int, int]:
            if first[0] != second[0]:
                return first if first[0] > second[0] else second
            return first[0], first[1] + second[1]

        def best_through(index: int) -> tuple[int, int]:
            best = (0, 0)
            while index > 0:
                best = merge(best, tree[index])
                index -= index & -index
            return best

        for value in nums:
            index = rank[value]
            length, count = best_through(index - 1)
            ending_here = (length + 1, count if length else 1)
            while index < len(tree):
                tree[index] = merge(tree[index], ending_here)
                index += index & -index

        return best_through(len(rank))[1]
