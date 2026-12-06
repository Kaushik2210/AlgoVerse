# 787. Cheapest Flights Within K Stops

**Commonly asked at:** Amazon, Google

There are `n` cities connected by flights, given as `flights[i] = [fromi, toi, pricei]`. Given `src`, `dst`, and `k`, find the cheapest price to travel from `src` to `dst` with at most `k` stops in between. Return `-1` if there's no such route.

**Example 1:**
```
Input: n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1
Output: 700
Explanation: 0 -> 1 -> 3 costs 100 + 600 = 700 (1 stop). The cheaper 0 -> 1 -> 2 -> 3 costs 400 but needs 2 stops, which exceeds k = 1.
```

**Example 2:**
```
Input: n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1
Output: 200
Explanation: 0 -> 1 -> 2 costs 200 with exactly 1 stop.
```

**Constraints:**
- 1 <= n <= 100
- 0 <= flights.length <= (n * (n - 1) / 2)
- flights[i] = [fromi, toi, pricei], 0 <= pricei <= 10^4
- 0 <= src, dst, k < n
- src != dst

## Approach

The tempting move is plain Dijkstra, but that's actually wrong here: Dijkstra finalizes the cheapest distance to each node the first time it's popped, with no regard for how many edges (stops) it took to get there. A route that's cheap but uses too many stops could get finalized first and block a slightly pricier route that fits within `k` stops from ever being considered. The stop-count limit means this isn't a pure shortest-path problem anymore — it's shortest path *bounded by hop count*, which calls for a Bellman-Ford-style relaxation instead.

Run up to `k + 1` relaxation rounds because a route with at most `k` stops uses at most `k + 1` flights. Initialize the cost to reach the source to zero and every other cost to infinity. In each round, read from the previous distance array and write improvements to a copy. The copy preserves routes using fewer flights, and reading only the previous array allows each round to add at most one flight.

Python stops early if a complete round finds no improvement anywhere. The next round would start with the same costs and run the same relaxations, so every later round would leave the costs unchanged. The final cost at the destination is the answer, or `-1` if the destination is still unreachable.

**Time complexity:** O((k + 1) · (n + E)) worst case. Each round copies `n` distances and scans `E` flights.

**Space complexity:** O(n) for the distance arrays.

## Walkthrough

Use flights `[[0,1,2], [1,2,2], [2,3,2], [0,3,9]]` and fly from 0 to 3. With one intermediate stop allowed, use at most two flights.

```text
flight budget    cost to 0    cost to 1    cost to 2    cost to 3
0                0            inf          inf          inf
1                0            2            inf          9
2                0            2            4            9
3                0            2            4            6
```

The cheaper route that goes through 1 and 2 costs 6 but requires three flights. With two flights available, the direct flight for 9 is the answer.

## Common mistakes

- Translate `k` stops into a budget of `k + 1` flights. Zero stops still allows one direct flight.
- Read costs from the previous round while writing the next. In-place updates could chain several edges during one round and exceed the budget.
- Check for an improvement at any city before stopping early. An unchanged destination cost can still drop after a cheaper route reaches an intermediate city.
