# 448. Find All Numbers Disappeared in an Array

**Commonly asked at:** Amazon

You're given an array `nums` of `n` integers where each value is between 1 and `n` (inclusive), but some values appear more than once while others don't appear at all. Return every number in the range `[1, n]` that is missing from `nums`, without using any extra space beyond the output array.

**Example 1:**
```
Input: nums = [4,3,2,7,8,2,3,1]
Output: [5,6]
```

**Example 2:**
```
Input: nums = [1,1]
Output: [2]
```

**Constraints:**
- n == nums.length
- 1 <= n <= 10^5
- 1 <= nums[i] <= n

## Approach

The naive fix is a hash set of everything seen, then scanning `[1, n]` for what's missing — that works but uses O(n) extra space, which the problem is nudging you away from.

Since every value is guaranteed to fall in `[1, n]`, the array itself can double as a hash set: value `v` "belongs" at index `v - 1`. Walk through the array once, and for every value `x` you see, go to index `abs(x) - 1` and negate whatever is there (using `abs(x)` because a value may have already been negated by an earlier duplicate). Negating in place is a way of marking "the number at this index-plus-one exists somewhere in the array" without needing a separate structure.

After this pass, any index still holding a positive number means its corresponding number `index + 1` was never marked — i.e. it never appeared in the original array. Collect those.

Optionally restore the array's signs afterward if you don't want to mutate the input's meaning — the problem only asks for the output, so this solution leaves it negated in place.

**Time complexity:** O(n) — two linear passes: one to mark, one to collect.

**Space complexity:** O(1) extra, not counting the output array — the input array itself is reused as the marker structure.

## Walkthrough

Take `nums = [2,2,3,5,5]`. For each value `v`, mark index `v - 1` as negative to indicate that `v` was seen.

```text
distinct seen value    newly marked index
2                      1
3                      2
5                      4
```

The final signs are `[+, -, -, +, -]`. Positive indices 0 and 3 give the missing values `[1,4]`.

Python restores any negative signs during the final scan after checking whether each slot is positive.

## Common mistakes

- Read each value with `abs` before using it as an index. Its cell may already be marked by an earlier value.
- Make a cell negative only if it is currently positive. Flipping its sign a second time would erase the mark for a duplicate.
- Restore a slot only after reading its final marker.

## Follow-ups

- *Same sign-marking idea:* negate the entry at each value's index; positive entries at the end are missing numbers.
- *Cyclic sort alternative:* place every value at its own index and report mismatches.
