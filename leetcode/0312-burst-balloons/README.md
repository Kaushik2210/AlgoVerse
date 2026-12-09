# 312. Burst Balloons

**Commonly asked at:** Google, LinkedIn

You're given `n` balloons in a row, indexed 0 to n-1, each with a number on it given by array `nums`. Bursting balloon `i` earns `nums[left] * nums[i] * nums[right]` coins, where `left` and `right` are the balloons currently adjacent to `i` (after previously burst balloons, treat out-of-bounds neighbors as a balloon with value 1). Return the maximum coins obtainable by bursting all the balloons in some order.

**Example 1:**
```
Input: nums = [3,1,5,8]
Output: 167
Explanation: Burst 1 (3*1*5=15), then 5 (3*5*8=120), then 3 (1*3*8=24), then 8 (1*8*1=8). Total: 15+120+24+8=167.
```

**Example 2:**
```
Input: nums = [1,5]
Output: 10
Explanation: Burst 1 (1*1*5=5), then 5 (1*5*1=5). Total: 5+5=10.
```

**Constraints:**
- n == nums.length
- 1 <= n <= 300
- 0 <= nums[i] <= 100

## Approach

The obvious trap is trying to decide which balloon to burst *first* — but that's a nightmare, because bursting a balloon changes who its neighbors are for every future burst, so the subproblems after a first choice aren't independent of each other in any clean way.

The reframe that unlocks this: instead of asking "which balloon bursts first in this range," ask "which balloon bursts *last* in this range." If balloon `k` is the last one standing (before it too gets burst) within some open interval `(i, j)` — meaning every other balloon strictly between `i` and `j` has already been cleared out by the time `k` goes — then at the moment `k` finally bursts, its only two remaining neighbors are exactly `nums[i]` and `nums[j]`, the fixed boundary balloons of the interval, regardless of what order everything else inside was burst in. That's what makes the multiplier `nums[i] * nums[k] * nums[j]` predictable and independent of the burst order used to clear out the rest of the interval — bursting `k` last means the interval hasn't touched its boundaries yet.

So pad `nums` with a 1 on each end (to represent the implicit boundary value when there's no real neighbor), and define `dp[i][j]` as the max coins obtainable from bursting every balloon strictly between padded indices `i` and `j` (exclusive on both ends), leaving `i` and `j` themselves untouched. For every `k` strictly between `i` and `j`, treat `k` as the last balloon burst in that interval: `dp[i][j] = max over k of dp[i][k] + dp[k][j] + nums[i]*nums[k]*nums[j]`. The two recursive terms `dp[i][k]` and `dp[k][j]` cover everything else inside the interval, already fully resolved on either side of `k`, before `k` itself is burst. Fill by increasing interval width; the answer is `dp[0][n+1]` on the padded array.

Python filters out zero-valued balloons before padding the list. Bursting a zero earns no coins. Moving all zero bursts to the start can only improve subsequent positive bursts, because any zero neighbor is replaced with a positive balloon or a boundary 1.

**Python time complexity:** O(n + p³) for scanning the input and solving the intervals over `p` positive balloons.

**Python auxiliary space:** O((p + 1)²) for the padded list and DP table.

## Walkthrough

For `nums = [2, 3, 4]`, pad with virtual boundaries to get `[1, 2, 3, 4, 1]`. Compare the three possibilities for the final burst in the full interval.

```text
last balloon    best coins before it    final burst    total
2               32                     1*2*1           34
3               18                     1*3*1           21
4               32                     1*4*1           36
```

The best order is `3, 2, 4`. Bursting 3 earns `2*3*4 = 24`. Then 2 earns `1*2*4 = 8`, and 4 earns `1*4*1 = 4`. In the subproblem that removes 2 and 3, balloon 4 is still present and serves as the right boundary.

## Common mistakes

- Choose the last balloon popped inside the interval. Its two surviving neighbors are then fixed for that subproblem.
- Pad both ends with 1 so the outermost balloons use the same recurrence.

## Pitfall

The interval boundaries stay in place while you solve the interior. If you include a boundary among the burst candidates, the two subproblems no longer have fixed neighbors.

## Follow-ups

- *Choose the last balloon to burst in each range,* not the first. Then the neighbours are fixed and the two sides become independent.
- *Pad both ends with 1* so edge balloons have neighbours. The DP is O(n^3).
