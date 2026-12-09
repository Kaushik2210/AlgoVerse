# 875. Koko Eating Bananas

**Commonly asked at:** Google, Amazon

Koko has `piles` piles of bananas, `piles[i]` bananas in the `i`-th pile. The guards leave for `h` hours. Each hour Koko picks one pile and eats up to `k` bananas from it — if that pile has fewer than `k`, she finishes it and doesn't eat from another pile that same hour. Find the minimum integer eating speed `k` such that she can eat all the bananas within `h` hours.

**Example 1:**
```
Input: piles = [3,6,7,11], h = 8
Output: 4
```

**Example 2:**
```
Input: piles = [30,11,23,4,20], h = 5
Output: 30
```

**Example 3:**
```
Input: piles = [30,11,23,4,20], h = 6
Output: 23
```

**Constraints:**
- 1 <= piles.length <= 10^4
- piles.length <= h <= 10^9
- 1 <= piles[i] <= 10^9

## Approach

Binary search for the smallest feasible eating speed. At speed `k`, a pile of size `p` needs `(p + k - 1) // k` hours. The integer expression rounds up without floating-point arithmetic. Sum the hours per pile and stop checking a speed as soon as it exceeds the limit.

Feasibility is monotone: a faster speed cannot increase any pile's hours. The smallest possible speed is at least the total number of bananas divided by the allowed hours, rounded up. The largest pile size is always feasible under the input constraints, because it allows one pile to be finished each hour.

**Time complexity:** O(n log(max(piles) + 1)) worst case for n piles.
**Space complexity:** O(1) auxiliary space.

## Walkthrough

For `piles = [4,7,9]` and `h = 6`, 20 bananas in six hours require speed at least 4. The search starts from 4 through 9.

```text
speed    hours by pile    total    next range
6        1,2,2            5        [4,6]
5        1,2,2            5        [4,5]
4        1,2,3            6        [4,4]
```

Speed 4 meets the time limit and is the minimum.

## Common mistakes

- Round per pile. Koko cannot use spare time from one hour on another pile.
- Treat finishing earlier than the limit as feasible too. The search finds the first speed with hours used at most `h`.

## Follow-ups

- *Hours for speed `s`:* the sum of `ceil(pile / s)`. It is monotone in `s`, so binary search works.
- *Bounds:* speed from 1 to the largest pile.
