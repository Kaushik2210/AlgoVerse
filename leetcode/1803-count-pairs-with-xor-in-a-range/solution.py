from typing import List


class TrieNode:
    __slots__ = ("children", "count")

    def __init__(self):
        self.children = [None, None]
        self.count = 0


class Solution:
    def countPairs(self, nums: List[int], low: int, high: int) -> int:
        upper = high + 1
        width = max(max(nums, default=0), upper).bit_length()
        bits = range(width - 1, -1, -1)
        root = TrieNode()

        def count_below(value: int, limit: int) -> int:
            if limit <= 0:
                return 0
            node = root
            count = 0
            for i in bits:
                if node is None:
                    break
                bit = (value >> i) & 1
                if (limit >> i) & 1:
                    smaller = node.children[bit]
                    if smaller is not None:
                        count += smaller.count
                    node = node.children[1 - bit]
                else:
                    node = node.children[bit]
            return count

        total = 0
        for value in nums:
            total += count_below(value, upper) - count_below(value, low)

            node = root
            for i in bits:
                bit = (value >> i) & 1
                child = node.children[bit]
                if child is None:
                    child = TrieNode()
                    node.children[bit] = child
                child.count += 1
                node = child

        return total
