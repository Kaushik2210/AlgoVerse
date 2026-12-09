from typing import List


class TrieNode:
    __slots__ = ("children",)

    def __init__(self):
        self.children = [None, None]


class Solution:
    def maximizeXor(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        values = sorted(set(nums))
        largest = max(values[-1] if values else 0, max((x for x, _ in queries), default=0))
        bits = range(max(1, largest.bit_length()) - 1, -1, -1)
        order = sorted(range(len(queries)), key=lambda i: queries[i][1])
        root = TrieNode()

        def insert(value: int) -> None:
            node = root
            for i in bits:
                bit = (value >> i) & 1
                child = node.children[bit]
                if child is None:
                    child = TrieNode()
                    node.children[bit] = child
                node = child

        def best_xor(value: int) -> int:
            node = root
            result = 0
            for i in bits:
                bit = (value >> i) & 1
                opposite = node.children[1 - bit]
                if opposite is not None:
                    result |= 1 << i
                    node = opposite
                else:
                    node = node.children[bit]
            return result

        answer = [-1] * len(queries)
        i = 0
        for query_id in order:
            value, limit = queries[query_id]
            while i < len(values) and values[i] <= limit:
                insert(values[i])
                i += 1
            if i:
                answer[query_id] = best_xor(value)
        return answer
