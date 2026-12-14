# 1049. Last Stone Weight II

**Commonly asked at:** Amazon

You have stones with weights given in `stones`. Same smashing rule as before (two stones combine into the absolute difference of their weights, or destroy each other if equal) — but this time you get to choose which pair to smash at each step. Return the smallest possible weight of the final remaining stone (0 if none remain).

**Example 1:**
```
Input: stones = [2,7,4,1,8,1]
Output: 1
Explanation: Split the stones into groups {2,7,1,1} (sum 11) and {4,8} (sum 12) — the closest possible split of the total (23) — leaving a final difference of 1.
```

**Example 2:**
```
Input: stones = [31,26,33,21,40]
Output: 5
```

**Constraints:**
- 1 <= stones.length <= 30
- 1 <= stones[i] <= 100

## Approach

Since you choose the order and pairing of every smash, think of it in reverse: assign every stone a `+` or `-` sign, and the final leftover weight is `|sum of + stones - sum of - stones|`. Any such signed sum is achievable through some sequence of smashes (each smash just flips one stone's effective sign relative to the running total), so the problem quietly becomes: split the stones into two groups so the difference between their sums is as small as possible.

That's exactly the shape of Partition Equal Subset Sum, except instead of asking "can the difference be made exactly 0", it asks "what's the smallest difference achievable" — which is really "what's the achievable subset sum closest to (but not exceeding) half the total".

Run a subset-sum DP: track the set of sums achievable using some subset of the stones seen so far, restricted to sums at most `total // 2` (going past the halfway point can never help, since the true minimum split is symmetric around it). After processing every stone, the largest achievable sum in that set, call it `best`, represents one group; the other group has `total - best`. The answer is `total - 2 * best`.

Store the reachable sums as bits. Shifting left by a stone's weight adds that weight to each reachable sum. OR the shifted value with the old bits to retain sums that skip the stone, then keep the sums up to half the total. C++ uses a fixed-size bitset for the maximum half-weight and only scans through the actual target.

**Complexity:** For total weight `T`, the packed subset updates do O(nT) bit work. Java and Python use O(T) bits. C++ processes and reserves the fixed capacity of 1,501 bits per update. The highest set bit at or below half the total gives `best`.

## Walkthrough

For `stones = [2, 4, 5, 8]`, the total weight is `19`. Track subset sums up to `9`, half the total rounded down.

| Stone just considered | Reachable sums up to 9 |
| --- | --- |
| None | `{0}` |
| 2 | `{0, 2}` |
| 4 | `{0, 2, 4, 6}` |
| 5 | `{0, 2, 4, 5, 6, 7, 9}` |
| 8 | `{0, 2, 4, 5, 6, 7, 8, 9}` |

Choose `4 + 5 = 9` on one side and `2 + 8 = 10` on the other. The smallest difference is `1`. A smash order that reaches it is `8 - 5 = 3`, then `4 - 2 = 2`, then `3 - 2 = 1`.

## Common mistakes

- Extend only the sums from before the current stone. Extending a sum created at the same step could use one stone twice.
- Include zero as the starting sum. It represents choosing no stones yet.
- Return the difference between both sides, `total - 2 * best`. The best subset sum itself is just one side's weight.

## Follow-ups

- *Partition into two groups* with sums as close as possible. The answer is `total - 2 * best subset sum`.
- *Subset DP:* iterate sums downward up to `total / 2`.
