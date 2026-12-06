# 1552. Magnetic Force Between Two Balls

**Commonly asked at:** Google, Amazon

There are `n` baskets at positions given by array `position`. You have `m` balls, and you must place them into baskets such that the minimum magnetic force between any two balls is maximized. The magnetic force between two balls in baskets at positions `x` and `y` is `|x - y|`. Return the maximum possible value of that minimum force.

**Example 1:**
```
Input: position = [1,2,3,4,7], m = 3
Output: 3
Explanation: Placing balls at positions 1, 4, 7 gives minimum pairwise distance 3, the best possible.
```

**Example 2:**
```
Input: position = [5,4,3,2,1,1000000000], m = 2
Output: 999999999
Explanation: Placing 2 balls at positions 1 and 1000000000 maximizes the (only) pairwise distance.
```

**Constraints:**
- n == position.length
- 2 <= n <= 10^5
- 1 <= position[i] <= 10^9
- All positions are distinct
- 2 <= m <= position.length

## Approach

This is the "maximize the minimum" flavor of binary search on the answer — the mirror image of the earlier "minimize the maximum" problems in this batch, so the search direction flips.

Sort `position` first. For a candidate minimum force `d`, place the first ball in the leftmost basket. Walk forward and place each next ball in the earliest basket at least `d` away from the last placement. Each earliest placement leaves at least as much room for later balls as any later eligible placement, so this scan fits the maximum number of balls at distance `d`. The distance is feasible if the scan fits at least `m` balls.

Feasibility here is monotonic in the opposite direction from before: a *smaller* `d` is always easier to satisfy (more balls fit), and a *larger* `d` gets harder. We want the largest `d` that's still feasible. Binary search over `d` from 1 up to `position[-1] - position[0]` (the full span), using the "round up" mid (`(lo + hi + 1) // 2`) so the search doesn't get stuck: if `d` is feasible, push `lo` up to `mid`, otherwise pull `hi` down to `mid - 1`. Converges to the maximum feasible minimum distance.

**Time complexity:** O(n log n) to sort, plus O(n log(max - min)) for the binary search, each step an O(n) greedy scan.

**Space complexity:** The feasibility test uses O(1) auxiliary space and stops when it has placed m balls. Python's initial sort can use O(n) auxiliary space.

## Walkthrough

1. Use `position = [13, 1, 10, 4, 7]` and `m = 3`. Sort the positions to get `[1, 4, 7, 10, 13]` and start with the search range `[1, 12]`.
2. Try the upper midpoint `7`. The greedy scan places balls at `1` and `10` and runs out of room for a third, so lower the upper bound to `6`.
3. In the resulting ranges `[1, 6]`, `[4, 6]`, and `[5, 6]`, the search tries `4`, `5`, and `6` in order. Each trial places three balls at `1`, `7`, and `13`, so raise the lower bound after each trial.
4. The bounds meet at `6`, the largest feasible minimum gap. The output is `6`.

## Common mistakes

- Sort the positions and measure each candidate gap from the basket that received the last ball.
- Place a ball when the gap is at least the trial distance, including equality.
- Use the upper midpoint so raising `lo` to a feasible `mid` makes progress when the bounds differ by one.
