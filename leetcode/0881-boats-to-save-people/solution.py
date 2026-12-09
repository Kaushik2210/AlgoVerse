from typing import List


class Solution:
    def numRescueBoats(self, people: List[int], limit: int) -> int:
        weights = sorted(people)
        light, heavy = 0, len(weights) - 1
        boats = 0
        while light < heavy:
            if weights[heavy - 1] + weights[heavy] <= limit:
                return boats + (heavy - light + 2) // 2
            if weights[light] + weights[heavy] <= limit:
                light += 1
            heavy -= 1
            boats += 1

        return boats + int(light == heavy)
