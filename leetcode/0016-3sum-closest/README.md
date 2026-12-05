# 16. 3Sum Closest

**Commonly asked at:** Amazon, Adobe

Given an array `nums` and a target, find three numbers whose sum is closest to `target`. Return that sum. Assume exactly one closest answer exists.

**Example 1:**
```
Input: nums = [-1,2,1,-4], target = 1
Output: 2
Explanation: -1 + 2 + 1 = 2 is closest to 1
```

**Example 2:**
```
Input: nums = [0,0,0], target = 1
Output: 0
```

## Approach

Checking every triple is O(n^3); the same sort-then-two-pointer trick from 3Sum applies here since the structure of the problem is identical, just optimizing for "closest" instead of "exactly equal."

Sort `nums`. Fix the first number with a loop over index `i`, then two-pointer scan `left = i + 1` and `right = n - 1` across the rest: compute the current triple sum, and if it's closer to `target` than the best found so far, update the best. Then move the pointers the same way 3Sum does — if the sum is less than `target`, moving `left` right can only increase the sum (getting it closer if it was too small); if the sum is greater than `target`, moving `right` left decreases it. If the sum exactly equals `target`, that's the closest possible (distance 0), so it can return immediately.

Unlike 3Sum, there's no need to skip duplicate values here — the goal isn't collecting unique triples, just tracking the single best sum, so re-examining an equal value can't produce a worse or duplicate-conflicting answer, it would just redundantly recompute the same sum.

**Time complexity:** O(n^2) — O(n log n) sort plus an O(n) loop with an O(n) two-pointer scan inside.

**Space complexity:** O(1) extra (ignoring sort space).

## Walkthrough

For `nums = [-5, -1, 2, 5, 8]` and `target = 10`, the first anchor is `-5`. Its two-pointer sums are `2, 5, 8`, all below the target, so the left pointer advances after each one. With anchor `-1`, the pair `(2, 8)` gives sum `9`. Moving left forward gives pair `(5, 8)` with sum `12`, so move right backward. The final anchor `2` gives `15`. The closest sum is `9`, one away from the target.

## Common mistakes

- Update the closest sum before moving a pointer. A candidate can be optimal even when it misses the target.
- When the sum is too small, advance the left pointer. When it is too large, retreat the right one.
- Return the sum itself. Its absolute difference from the target is used only for comparisons.
