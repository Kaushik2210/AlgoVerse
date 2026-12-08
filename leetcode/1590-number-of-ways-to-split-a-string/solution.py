class Solution:
    def numWays(self, s: str) -> int:
        MOD = 10 ** 9 + 7
        n = len(s)
        total_ones = s.count('1')

        if total_ones % 3 != 0:
            return 0

        if total_ones == 0:
            # any two of the (n-1) gaps between characters can be the cut
            # points, and every choice is valid since there are no 1's to balance
            return ((n - 1) * (n - 2) // 2) % MOD

        each = total_ones // 3
        second_target = 2 * each
        ones = first_cut_choices = second_cut_choices = 0
        for bit in s:
            if bit == '1':
                ones += 1
            if ones == each:
                first_cut_choices += 1
            elif ones == second_target:
                second_cut_choices += 1

        return (first_cut_choices * second_cut_choices) % MOD
