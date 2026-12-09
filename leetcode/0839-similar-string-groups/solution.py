from typing import List


class Solution:
    def numSimilarGroups(self, strs: List[str]) -> int:
        words = list(dict.fromkeys(strs))
        parent = list(range(len(words)))
        size = [1] * len(words)
        groups = len(words)

        def find(i: int) -> int:
            while parent[i] != i:
                parent[i] = parent[parent[i]]
                i = parent[i]
            return i

        def one_swap(a: str, b: str) -> bool:
            if len(a) != len(b):
                return False
            mismatch = None
            swapped = False
            for left, right in zip(a, b):
                if left == right:
                    continue
                if mismatch is None:
                    mismatch = (left, right)
                elif swapped or mismatch != (right, left):
                    return False
                else:
                    swapped = True
            return mismatch is None or swapped

        for i, word in enumerate(words):
            for j in range(i + 1, len(words)):
                left, right = find(i), find(j)
                if left == right or not one_swap(word, words[j]):
                    continue
                if size[left] < size[right]:
                    left, right = right, left
                parent[right] = left
                size[left] += size[right]
                groups -= 1
                if groups == 1:
                    return 1

        return groups
