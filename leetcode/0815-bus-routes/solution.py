from collections import defaultdict, deque
from typing import List


class Solution:
    def numBusesToDestination(self, routes: List[List[int]], source: int, target: int) -> int:
        if source == target:
            return 0

        stop_to_routes = defaultdict(list)
        for route_id, route in enumerate(routes):
            for stop in route:
                stop_to_routes[stop].append(route_id)

        if source not in stop_to_routes or target not in stop_to_routes:
            return -1

        seen = bytearray(len(routes))
        queue = deque()
        for route_id in stop_to_routes.pop(source):
            seen[route_id] = 1
            queue.append((route_id, 1))

        while queue:
            route_id, buses = queue.popleft()
            for stop in routes[route_id]:
                if stop == target:
                    return buses
                for next_route in stop_to_routes.pop(stop, ()):
                    if not seen[next_route]:
                        seen[next_route] = 1
                        queue.append((next_route, buses + 1))

        return -1
