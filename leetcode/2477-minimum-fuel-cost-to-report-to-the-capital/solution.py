from typing import List


class Solution:
    def minimumFuelCost(self, roads: List[List[int]], seats: int) -> int:
        n = len(roads) + 1
        degree = [0] * n
        neighbor_xor = [0] * n
        for a, b in roads:
            degree[a] += 1
            degree[b] += 1
            neighbor_xor[a] ^= b
            neighbor_xor[b] ^= a

        passengers = [1] * n
        leaves = [city for city in range(1, n) if degree[city] == 1]
        fuel = 0

        while leaves:
            city = leaves.pop()
            # At a leaf, the XOR contains exactly the one remaining neighbor.
            parent = neighbor_xor[city]
            fuel += (passengers[city] + seats - 1) // seats
            passengers[parent] += passengers[city]
            neighbor_xor[parent] ^= city
            degree[parent] -= 1
            if parent != 0 and degree[parent] == 1:
                leaves.append(parent)

        return fuel
