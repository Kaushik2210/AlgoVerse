from typing import List


class Solution:
    def twoCitySchedCost(self, costs: List[List[int]]) -> int:
        baseline = 0
        changes = []
        for city_a, city_b in costs:
            baseline += city_b
            changes.append(city_a - city_b)

        changes.sort()
        return baseline + sum(changes[i] for i in range(len(changes) // 2))
