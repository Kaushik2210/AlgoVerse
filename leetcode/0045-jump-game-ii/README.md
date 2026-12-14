# 45. Jump Game II

**Commonly asked at:** Amazon, Google

You're given an array `nums` where `nums[i]` is the maximum number of steps you can jump forward from index `i`. Starting at index 0, return the minimum number of jumps needed to reach the last index. You're guaranteed it's always possible to reach the end.

**Example 1:**
```
Input: nums = [2,3,1,1,4]
Output: 2
Explanation: Jump 1 step from index 0 to 1, then 3 steps to the last index.
```

**Example 2:**
```
Input: nums = [2,3,0,1,4]
Output: 2
```

**Constraints:**
- 1 <= nums.length <= 10^4
- 0 <= nums[i] <= 1000
- It's guaranteed you can reach nums[length - 1]

## Approach

A DP where `dp[i]` is the minimum jumps to reach index `i` works (try every previous reachable index and take the min + 1), but that's O(n^2) in the worst case. This can be done greedily in one linear pass by thinking in terms of "levels" — like a BFS over ranges instead of individual indices.

Picture the jumps as expanding levels: level 0 is just index 0. Level 1 is every index reachable in one jump from level 0. Level 2 is every index reachable in one jump from anywhere in level 1. The answer is the level number that contains the last index — which is exactly BFS shortest-path thinking, just without an explicit queue, because a whole level is a contiguous range `[current_end + 1, farthest]`.

Track `current_end`, the farthest index in the current level, and `farthest`, the best reach into the next level. When `i` reaches `current_end`, commit one jump and advance the boundary to `farthest`. Stop after the first committed jump whose boundary reaches or passes the destination. Cells inside that new level cannot improve the jump count already established.

**Time complexity:** O(n) — a single pass through the array.

**Space complexity:** O(1) — just a few running variables.

## Walkthrough

Take `nums = [2, 0, 3, 1, 0, 0]`. At index 0, `farthest` becomes 2. Since index 0 is the current boundary, the method records jump 1 and sets `current_end = 2`.

Index 1 contributes reach 1, so `farthest` remains 2. Index 2 extends it to 5. This completes the current range, so the method records jump 2 and sets `current_end = 5`. The destination is now covered, so the method returns `2` without scanning indices 3 and 4. An optimal route is `0 -> 2 -> 5`.

## Common mistakes

- Update the running maximum reach for every scanned index, including indices before the boundary.
- Increment the jump count only when the scan reaches the current boundary.
- End the scan before the destination so reaching it does not count as another jump.

## Follow-ups

- *Unreachable variant:* return -1 if the current level ends without reaching a new index. For example, `[3,2,1,0,4]` stalls at index 3.

- *Levels view:* each jump extends reach to a new range of indices. Count how many times the current range ends.
- *Reachability is guaranteed,* so no unreachable-case check is required.
