# 18. 4Sum

**Commonly asked at:** Amazon

Given an array `nums` and a target, find all unique quadruplets `[nums[a], nums[b], nums[c], nums[d]]` (distinct indices) that sum to `target`. The result must not contain duplicate quadruplets.

**Example 1:**
```
Input: nums = [1,0,-1,0,-2,2], target = 0
Output: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
```

**Example 2:**
```
Input: nums = [2,2,2,2,2], target = 8
Output: [[2,2,2,2]]
```

## Approach

Sort a copy of the values. Fix two starting indices and search the suffix with two pointers for the remaining sum. A sum below the target needs a larger left value. A sum above it needs a smaller right value. After a match, move both pointers past the values just used. Skip repeated starting values at the same loop depth.

For each starting index, compare the target with the smallest and largest sums still possible with that index fixed. A minimum above the target also rules out later starts at that loop depth. A maximum below the target rules out only this start.

**Time complexity:** O(n^3) worst case including the pointer scans.
**Space complexity:** O(n) for the sorted copy, excluding output.

## Walkthrough

For `[-3,-1,-1,0,1,2,2,4]` with target zero, fix -3 and the first -1. The pair -1 and 4 gives -1 overall, so move left to 0 for the first match `[-3,-1,0,4]`. Continuing inward finds `[-3,-1,2,2]`. Later starts yield `[-3,0,1,2]` and `[-1,-1,0,2]`.

## Common mistakes

- Keep valid repeated values at different indices. Skip repeats only when they would recreate a result.
- Break on a minimum above the target. Continue on a maximum below the target because a later start may reach it.
- Move both pointers after a match.

## Follow-ups

- *Sort, fix two numbers, then two pointers:* O(n^3).
- *Skip duplicates* at every level, and use a wide integer for sums in fixed-width languages.
