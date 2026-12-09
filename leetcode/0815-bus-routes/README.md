# 815. Bus Routes

**Commonly asked at:** Google

You're given a list `routes` where `routes[i]` is the set of bus stops that the `i`-th bus visits in a loop, and you're standing at stop `source`. Find the minimum number of buses you must take to reach stop `target`. If it's not possible, return `-1`.

You can transfer buses at any stop that both routes pass through.

**Example 1:**
```
Input: routes = [[1,2,7],[3,6,7]], source = 1, target = 6
Output: 2
Explanation: take bus 0 from stop 1 to stop 7, then bus 1 from stop 7 to stop 6.
```

**Example 2:**
```
Input: routes = [[7,12],[4,5,15],[6],[15,19],[9,12,13]], source = 15, target = 12
Output: -1
Explanation: there's no route that connects the component containing 15 to the one containing 12.
```

**Constraints:**
- `1 <= routes.length <= 500`
- `1 <= routes[i].length <= 10^5`
- `0 <= routes[i][j] < 10^6`
- `0 <= source, target < 10^6`

## Approach

The instinct is to BFS over stops, but that misses the actual cost of the problem: switching stops on the *same* bus is free, only switching *buses* costs a step. So the graph to search isn't stops — it's routes. Two routes are "adjacent" the instant they share any stop, because that shared stop is where you can hop from one bus to the other.

Build a map from each stop to the list of route indices that pass through it. Then BFS starting from every route directly reachable from `source` (all routes touching the `source` stop, at a cost of 1 bus). From a route, for each stop it visits, walk to all other routes touching that stop and enqueue any route not visited yet, one bus further. The moment you visit a stop equal to `target` while processing some route, the current bus count is the answer, since you're standing at `target` after that bus ride.

In Python, check that both endpoints are served by a route before searching. When a stop first offers transfers, remove that stop's route list from the index. BFS has already offered every transfer there at the cheapest possible boarding count, so the list never needs to be scanned again. Mark routes separately when enqueuing them.

If `source == target`, return zero even if no route serves that stop.

**Time complexity:** O(S), where S is the total number of stops listed across all routes. Each route and each stop's transfer list is scanned at most once after building the index.
**Space complexity:** O(S) for the transfer index, route flags, and queue.

## Walkthrough

Use routes `[[1,2,3], [3,8], [2,4], [4,8]]` with source 1 and target 8. The first route is the only bus that stops at 1, so it starts at BFS distance 1.

```text
buses boarded    route indices    useful stops
1                0                2 and 3 allow transfers
2                2 and 1          route 1 reaches 8
```

Board route 0, transfer at stop 3, and take route 1 to stop 8. Transferring at stop 2 would eventually work through route 3, but would require three buses.

## Common mistakes

- Count a boarded bus as one BFS step. Visiting a new stop on the current bus does not increase the count.
- Mark routes when enqueuing them. Several stops may discover the same route, and the first discovery already has the fewest boardings.

## Follow-ups

- *Nodes are routes, not stops:* map stops to routes and expand by transferring to unvisited routes.
- *Answer:* the number of buses taken.
