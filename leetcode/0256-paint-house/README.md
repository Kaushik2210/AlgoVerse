# 256. Paint House

**Commonly asked at:** Meta, Google

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway as a clean introduction to the "small fixed number of states per step" style of DP that generalizes to House Robber-style and Paint Fence-style problems.*

There are `n` houses in a row, each of which needs to be painted one of 3 colors: red, blue, or green. The cost of painting each house a given color is different, given as an `n x 3` cost matrix where `costs[i][0]`, `costs[i][1]`, `costs[i][2]` are the costs of painting house `i` red, blue, and green respectively. No two adjacent houses may be painted the same color. Return the minimum total cost to paint all houses.

**Example 1:**
```
Input: costs = [[17,2,17],[16,16,5],[14,3,19]]
Output: 10
Explanation: Paint house 0 blue (2), house 1 green (5), house 2 blue (3). 2+5+3=10.
```

**Example 2:**
```
Input: costs = [[7,6,2]]
Output: 2
```

**Constraints:**
- costs.length == n
- costs[i].length == 3
- 1 <= n <= 100
- 1 <= costs[i][j] <= 20

## Approach

There are only 3 colors, so the state at each house is small enough to track exhaustively: for each house, keep the minimum total cost of painting everything up through this house given that this particular house ends up red, blue, or green. Trying every full color assignment would be O(3^n), but since a house's best cost for a given color only depends on the *previous* house's best costs for the other two colors, this collapses into a simple forward DP with three running values.

Start with `red = costs[0][0]`, `blue = costs[0][1]`, `green = costs[0][2]` for house 0. For every subsequent house, compute new values: the new cost of painting this house red is `costs[i][0] + min(prev_blue, prev_green)` (it can't reuse whichever color the previous house had if that would repeat, but since this house is painted red, only the previous house's non-red options matter), and similarly for blue and green using the other two previous values. After processing all houses, the answer is the minimum of the three final running values.

**Time complexity:** O(n) — one pass over the houses, O(1) work per house.

**Space complexity:** O(1) — only the three running totals for the previous house are kept at any time.

## Walkthrough

For `costs = [[2, 7, 5], [3, 6, 1], [4, 2, 8]]`, the first row initializes the red, blue, and green totals to `(2, 7, 5)`. The second row gives `(3 + 5, 6 + 2, 1 + 2) = (8, 8, 3)`. The third row gives `(4 + 3, 2 + 3, 8 + 8) = (7, 5, 16)`. The method returns the smallest final total, `5`, achieved with red, green, then blue.

## Common mistakes

- Exclude the current color when choosing the previous house's total.
- Compute all three new totals from the previous row before updating `red`, `blue`, and `green`.
- Take the minimum of the final running totals, which include the earlier houses.

## Follow-ups

- *State:* the cost of painting house `i` with color `c` is its own cost plus the cheaper of the other two colors for the house before.
- *Only the previous row matters,* so three numbers suffice.
