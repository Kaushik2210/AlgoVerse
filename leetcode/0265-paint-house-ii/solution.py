from typing import List


class Solution:
    def minCostII(self, costs: List[List[int]]) -> int:
        cheapest = runner_up = 0
        cheapest_color = -1

        for row in costs:
            next_cheapest = next_runner_up = float("inf")
            next_color = -1
            for color, price in enumerate(row):
                previous = runner_up if color == cheapest_color else cheapest
                total = price + previous
                if total < next_cheapest:
                    next_runner_up = next_cheapest
                    next_cheapest, next_color = total, color
                elif total < next_runner_up:
                    next_runner_up = total
            cheapest, runner_up = next_cheapest, next_runner_up
            cheapest_color = next_color

        return cheapest
