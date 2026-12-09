from typing import List


class Solution:
    def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:
        outgoing = [[] for _ in range(n)]
        for origin, destination, price in flights:
            outgoing[origin].append((destination, price))

        infinity = float("inf")
        best = [infinity] * n
        best[src] = 0
        active = {src}
        for _ in range(k + 1):
            updates = {}
            for origin in active:
                for destination, price in outgoing[origin]:
                    candidate = best[origin] + price
                    if candidate < updates.get(destination, best[destination]):
                        updates[destination] = candidate

            if not updates:
                break
            for city, price in updates.items():
                best[city] = price
            active = updates.keys()

        return -1 if best[dst] == infinity else best[dst]
