# 265. Paint House II

**Commonly asked at:** Google

*Note: this problem is marked premium on LeetCode.*

There are a row of `n` houses, each house can be painted with one of the `k` colors. The cost of painting each house with a certain color is different. You have to paint all the houses such that no two adjacent houses have the same color.

The cost of painting each house with a certain color is represented by an `n x k` cost matrix `costs`. For example, `costs[0][0]` is the cost of painting house `0` with color `0`; `costs[1][2]` is the cost of painting house `1` with color `2`, and so on. Return the minimum cost to paint all houses.

**Example 1:**
```
Input: costs = [[1,5,3],[2,9,4]]
Output: 5
Explanation: Paint house 0 into color 0, paint house 1 into color 2. Minimum cost: 1 + 4 = 5;
```

**Example 2:**
```
Input: costs = [[1,3],[2,4]]
Output: 5
```

**Constraints:**
- costs.length == n
- costs[i].length == k
- 1 <= n <= 100
- 2 <= k <= 20
- 0 <= costs[i][j] <= 20

## Approach

Standard house-painting DP (same idea as Paint House with 2 colors, generalized to k), but computing "the minimum cost among all colors except this one" naively for every house/color pair is O(k) each time, giving O(n*k^2) — fine for the plain version but this variant is designed to be solved in O(n*k).

The trick: for each row, only two numbers matter — the smallest previous-house cost and the second-smallest, plus which color achieved the smallest. For any color `c` being considered on the current house:
- If `c` is *not* the color that achieved the previous row's minimum, the best previous cost it can build on is simply that overall minimum (`min1`).
- If `c` *is* the color that achieved the previous row's minimum, it can't reuse that same color's cost (adjacent houses must differ), so it falls back to the second-smallest (`min2`).

In Python, keep the previous house's two minima and the cheapest color while scanning the current row. As you compute each color's new total, update a separate set of minima. Replace the previous minima only after the whole row has been processed.

After processing every house, the cheapest total is the answer.

**Time complexity:** O(n * k). Python uses one pass per house.

**Python auxiliary space:** O(1). Only the two sets of minima and their cheapest colors are needed during a row.

## Walkthrough

For `costs = [[5, 2, 2, 7], [1, 3, 4, 0]]`, the first house's cheapest color is `1` at cost `2`. Color `2` ties it, so the runner-up cost is also `2`. For the second house, color `1` uses the runner-up and every other color uses the cheapest cost. The computed totals are `3, 5, 6, 2`, of which Python retains only the two smallest. The answer is `2`.

## Common mistakes

- Let two colors with equal totals occupy both minimum slots.
- Use the index of the first minimum to decide when to use the second minimum.
- Add each color's current painting cost to the chosen previous total before taking the final minimum.

## Follow-ups

- *O(n * k):* keep the smallest and second smallest of the previous row, so each color uses the smallest that is not its own color.
- *Naive version* takes O(n * k^2).
