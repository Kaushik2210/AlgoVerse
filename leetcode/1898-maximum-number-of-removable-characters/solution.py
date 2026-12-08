from typing import List


class Solution:
    def maximumRemovals(self, s: str, p: str, removable: List[int]) -> int:
        if not p:
            return len(removable)

        n = len(s)
        never_removed = len(removable) + 1
        removed_at = [never_removed] * n
        for step, index in enumerate(removable, start=1):
            removed_at[index] = step

        def is_subsequence(k: int) -> bool:
            j = 0
            for i, char in enumerate(s):
                if removed_at[i] > k and char == p[j]:
                    j += 1
                    if j == len(p):
                        return True
            return False

        lo, hi = 0, len(removable)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if is_subsequence(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
