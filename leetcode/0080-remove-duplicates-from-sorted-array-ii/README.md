# 80. Remove Duplicates from Sorted Array II

**Commonly asked at:** Microsoft, Amazon

Given a sorted integer array `nums`, remove duplicates in place so that each unique value appears at most **twice**, keeping the relative order. Return `k`, the number of elements kept — the first `k` slots of `nums` should hold the result, the rest don't matter.

**Example 1:**
```
Input: nums = [1,1,1,2,2,3]
Output: 5, nums = [1,1,2,2,3,_]
```

**Example 2:**
```
Input: nums = [0,0,1,1,1,1,2,3,3]
Output: 7, nums = [0,0,1,1,2,3,3,_,_]
```

**Constraints:**
- 1 <= nums.length <= 3 * 10^4
- -10^4 <= nums[i] <= 10^4
- `nums` is sorted in non-decreasing order

## Approach

This is the classic two-pointer in-place trick, just with the "allow up to two copies" rule instead of "allow only one." A brute-force approach would shift elements left every time a third duplicate is found, which is O(n^2) in the worst case — the two-pointer version does it in one pass.

Keep a `write` index for where the next kept element goes, and let `read` scan through the whole array. The key test: `nums[read]` is safe to keep if `write` hasn't placed 2 elements yet, or if `nums[read]` differs from the value two slots behind `write` (`nums[write - 2]`). Since the array is sorted, comparing against `nums[write - 2]` is exactly asking "would this make three in a row?" — if the value two spots back in the *result so far* matches, keeping this one would be a third copy, so skip it. Otherwise write `nums[read]` into `nums[write]` and advance `write`.

Because the array is already sorted, all duplicates of any value are consecutive, so this single backward-looking comparison is enough to enforce the at-most-two rule without any extra counting.

**Time complexity:** O(n) — one pass with `read`, constant work per element.

**Space complexity:** O(1) — everything is done in place.

## Walkthrough

Start with `nums = [-2, -2, -2, 0, 0, 0, 4]`. The first two reads are accepted, leaving `write = 2`. The third `-2` matches `nums[write - 2]` at index 0, so it is skipped.

The first two zeroes are written to indices 2 and 3. The third zero now matches index `4 - 2 = 2` and is skipped. The 4 differs from the zero at index 2, so it is written at index 4. The method returns `5`, with valid prefix `[-2, -2, 0, 0, 4]`.

## Common mistakes

- Compare against two positions before write in the compacted prefix.
- Advance write only after keeping an element so it stays equal to the valid prefix length.
- Use the returned length when verifying the prefix because slots after it can still contain old values.

## Follow-ups

- *Rule:* write the current value when the array is shorter than 2 or it differs from the element two places behind the write position.
- *Generalizes* to any allowed count k by looking k places behind.
