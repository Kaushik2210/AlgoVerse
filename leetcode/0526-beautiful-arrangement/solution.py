from functools import cache


class Solution:
    def countArrangement(self, n: int) -> int:
        allowed = [0] * (n + 1)
        for position in range(1, n + 1):
            for value in range(1, n + 1):
                if value % position == 0 or position % value == 0:
                    allowed[position] |= 1 << (value - 1)

        full = (1 << n) - 1

        @cache
        def count(used: int) -> int:
            if used == full:
                return 1

            position = used.bit_count() + 1
            choices = allowed[position] & ~used
            total = 0
            while choices:
                pick = choices & -choices
                total += count(used | pick)
                choices ^= pick
            return total

        return count(0)
