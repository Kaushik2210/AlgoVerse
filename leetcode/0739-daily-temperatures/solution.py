from typing import List


class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        waits = [0] * len(temperatures)
        hottest = float("-inf")
        for day in range(len(temperatures) - 1, -1, -1):
            temperature = temperatures[day]
            if temperature >= hottest:
                hottest = temperature
                continue

            warmer = day + 1
            while temperatures[warmer] <= temperature:
                warmer += waits[warmer]
            waits[day] = warmer - day

        return waits
