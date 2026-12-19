# 90. Subsets II

**Commonly asked at:** Amazon

Given an integer array `nums` that may contain duplicates, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.

**Example 1:**
```
Input: nums = [1,2,2]
Output: [[],[1],[1,2],[1,2,2],[2],[2,2]]
```

**Example 2:**
```
Input: nums = [0]
Output: [[],[0]]
```

**Constraints:**
- 1 <= nums.length <= 10
- -10 <= nums[i] <= 10

## Approach

This is Subsets (78) with duplicate values in the input, which would otherwise generate duplicate subsets (e.g. picking "the first 2" vs "the second 2" as the only element in an otherwise identical subset). It uses the exact same backtracking skeleton — at each step, record the current path as a subset, then try extending it with each remaining candidate — with one rule added to dodge duplicates.

Sort the array first so equal values are adjacent. Then, within a single call's loop over candidates to extend the current path with, skip a candidate if it equals the previous candidate considered at that same loop (`i > start and nums[i] == nums[i-1]`). This is the same trick used in Combination Sum II: it doesn't stop equal values from ever being used together (a subset like `[2,2]` is still built by using both at *different* recursion depths), it only stops the same value from being chosen twice as the "next pick" at one decision point, which is exactly what would otherwise generate the same subset twice.

**Time complexity:** O(n · 2^n) worst case including copying subsets into the output. With distinct elements, each value appears in half the subsets. Each implementation sorts a copy so the caller's list keeps its original order.

**Space complexity:** O(n) for the sorted copy, recursion depth, and path, on top of the O(n * 2^n) needed to store the output subsets.

## Walkthrough

Use `nums = [3, 1, 3]`. Sorting puts the equal values together as `[1, 3, 3]`. The first call saves the empty path, then the branch starting with 1 saves `[1]`. Choosing the first 3 saves `[1, 3]`. Its recursive call starts at the second 3, so that 3 is eligible and produces `[1, 3, 3]`.

Back at path `[1]`, the second 3 is skipped because it duplicates the previous choice at that depth. At the root, choosing the first 3 produces `[3]` and `[3, 3]`. The root also skips its second 3. The method returns `[[], [1], [1, 3], [1, 3, 3], [3], [3, 3]]`.

## Common mistakes

- Sort before comparing neighbors so equal values are adjacent.
- Use i greater than start in the skip condition so equal values can still be chosen at deeper levels.
- Save a copy of each path because later pops mutate the working list.

## Follow-ups

- *Sort first,* then skip a value when it equals the previous one and the previous one was not taken at this level.
- *Iterative form:* when a value repeats, extend only the subsets created in the previous step.
