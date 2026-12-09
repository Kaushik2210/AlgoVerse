from typing import List


class Solution:
    def totalFruit(self, fruits: List[int]) -> int:
        last = other = None
        trailing = window = best = 0

        for fruit in fruits:
            if fruit == last or fruit == other:
                window += 1
            else:
                window = trailing + 1

            if fruit == last:
                trailing += 1
            else:
                last, other = fruit, last
                trailing = 1
            best = max(best, window)

        return best
