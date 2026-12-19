# 47. Permutations II

**Commonly asked at:** Amazon, Meta, Microsoft

Given a collection of numbers `nums` that might contain duplicates, return all possible unique permutations in any order.

**Example 1:**
```
Input: nums = [1,1,2]
Output:
[[1,1,2],
 [1,2,1],
 [2,1,1]]
```

**Example 2:**
```
Input: nums = [1,2,3]
Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
```

**Constraints:**
- 1 <= nums.length <= 8
- -10 <= nums[i] <= 10

## Approach

This is Permutations (46) with duplicate input values, which on its own would produce duplicate permutations if handled naively (e.g. swapping which of two equal `1`s goes first produces two "different" paths that look identical in the output). The backtracking skeleton is the same "used" array + build-path-position-by-position approach, but with a rule added to prevent picking equal values redundantly at the same decision point.

Java and C++ sort a copy so equal values sit next to each other while the input order stays intact. Then, at each recursive call, when choosing what to place next, skip a candidate if it's equal to the previous element in the array AND that previous element hasn't been used yet at this point in the recursion. The "hasn't been used yet" condition is the key subtlety: it enforces that among a run of equal values, they only ever get placed in left-to-right order relative to each other within a single permutation — so the recursion only explores one canonical way to interleave a group of duplicates, and never both.

That is the index-based version. In Python, count each distinct value and choose directly from the values with copies remaining. Decrement a count before descending and restore it when returning. One branch per value prevents equivalent paths from being generated.

**Time complexity:** O(n! · n) worst case including output copies. Python checks only distinct values at each node.

**Auxiliary space:** O(n) for the path and recursion stack, plus the frequency map in Python or the sorted copy and used flags in Java and C++.

## Walkthrough

`[1,1,2]`

```
pick 1 first     one 1 and one 2 left -> [1,1,2], [1,2,1]
pick 2 first     two copies of 1 left -> [2,1,1]
```

## Common mistakes

- Allow a value at multiple depths when its count is still positive.
- Restore the count on backtracking so the next branch sees the original multiset.

## Follow-ups

- *Count them without listing:* n! divided by the factorial of each value's frequency.
