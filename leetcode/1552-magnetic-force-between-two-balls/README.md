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

Feasibility decreases as the trial gap grows. The minimum gap cannot exceed the full span divided by `m - 1`, since m balls require m - 1 gaps. Binary search for the largest feasible gap, using the upper midpoint so that a feasible trial always advances the lower bound. Python sorts a copy to preserve the input.

**Time complexity:** O(n log n + n log(G + 1)), where G is the span-based upper bound.
**Space complexity:** O(n) for the sorted copy.

## Walkthrough

For `[13,1,10,4,7]` with three balls, the span is 12. Two gaps must fit into that span, so the upper bound is 6. Trials at gaps 4, 5, and 6 all place balls in baskets `1,7,13`. The search returns 6.

## Common mistakes

- Sort the positions and measure each candidate gap from the basket that received the last ball.
- Place a ball when the gap is at least the trial distance, including equality.
- Use the upper midpoint so raising `lo` to a feasible `mid` makes progress when the bounds differ by one.

## Follow-ups

- *Sort the baskets,* binary search the minimum gap, and greedily place balls at least that far apart.
- *Check:* feasible if you can place `m` balls.
