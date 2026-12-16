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

Python uses a sorted copy so the input stays in order. All three implementations use the same bounds. For a given starting value, find the smallest and largest possible sums. If the smallest is at least the target, compare that sum against the best and stop. Every later starting index has an equal or larger minimum. If the largest is at most the target, it is this starting index's closest sum, so compare it and skip the pointer scan.

**Time complexity:** O(n^2) in the worst case after sorting.
**Space complexity:** O(n) for the sorted copy.

## Walkthrough

For `nums = [-5,-1,2,5,8]` and target 10, the largest sum starting at -5 is `-5 + 5 + 8 = 8`, so save 8 without a scan. Starting at -1, the outer pair `(2, 8)` gives 9, and the next pair `(5, 8)` gives 12. The best remains 9.

At the final starting value 2, the smallest sum is 15, so the search stops. The answer is 9.

## Common mistakes

- Update the closest sum before moving a pointer. A candidate can be optimal even when it misses the target.
- When the sum is too small, advance the left pointer. When it is too large, retreat the right one.
- Return the sum itself. Its absolute difference from the target is used only for comparisons.

## Follow-ups

- *Early exit:* return at once when a sum equals the target exactly.
- *Cost:* sort once and run two pointers for each anchor, so O(n^2) overall.
