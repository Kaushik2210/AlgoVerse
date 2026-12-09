# 493. Reverse Pairs

**Commonly asked at:** Google, Amazon

You're given an integer array `nums`. Return the number of "reverse pairs" — pairs of indices `(i, j)` where `i < j` and `nums[i] > 2 * nums[j]`.

**Example 1:**
```
Input: nums = [1,3,2,3,1]
Output: 2
Explanation: (1,4) -> nums[1]=3 > 2*nums[4]=2, and (3,4) -> nums[3]=3 > 2*nums[4]=2.
```

**Example 2:**
```
Input: nums = [2,4,3,5,1]
Output: 3
```

**Constraints:**
- 1 <= nums.length <= 5 * 10^4
- -2^31 <= nums[i] <= 2^31 - 1

## Approach

This is the same merge-sort-counting technique as counting smaller-numbers-to-the-right, adapted to the `> 2x` condition instead of plain `>`. Brute force is O(n^2); merge sort brings it down to O(n log n) by counting cross-half qualifying pairs during the merge, while both halves are still individually sorted.

Recursively split `nums` in half and sort each half. Right before actually merging the two sorted halves together, run a separate counting pass over them: for each element `left[i]` (walking left to right), advance a pointer `j` through `right` as long as `left[i] > 2 * right[j]` — since `right` is sorted, once `left[i] > 2 * right[j]` holds for some `j`, it also holds for every smaller `right[0..j]`, so the count of valid partners for `left[i]` is just `j` at the point the `while` loop stops. Because `left[i]` is non-decreasing as `i` increases (the left half is sorted) and `right[j]` is non-decreasing, `j` never needs to reset or move backward across the whole pass — giving an O(len(left) + len(right)) two-pointer scan instead of a nested loop.

This counting has to happen *before* the actual merge step (which interleaves the two sorted halves into one) because the merge would destroy the clean separation between "originally from the left half" and "originally from the right half" that the pair condition (`i < j`, i.e. left-half index before right-half index) depends on. Once counting is done, the ordinary merge proceeds untouched, and doubles as what keeps recursion at O(n log n) overall.

The Python implementation merges iteratively. Start with sorted runs of length one, count across neighboring runs, and merge each pair of runs into a reusable destination array. Swap the arrays and double the run length after each pass. This preserves the input and avoids recursion and per-merge subarrays.

**Time complexity:** O(n log n) for O(log n) passes, each doing O(n) counting and merging.
**Space complexity:** O(n) for the two reusable arrays.

## Walkthrough

For `nums = [4,2,-1,-1]`, the last two values form a pair because `-1 > 2 * -1`. The first two do not because `4 > 2 * 2` is false.

```text
sorted left half      [2,4]
sorted right half     [-1,-1]
left value 2          2 qualifying right indices
left value 4          2 qualifying right indices
```

The final merge adds four cross-half pairs to the one pair inside the right half, for a total of 5. The right pointer stays at the end once both values qualify for 2 because they also qualify for 4.

## Common mistakes

- Use strict `>` with twice the right value. Ordinary inversion counting gives the wrong answer for both `[4,2]` and `[-1,-1]`.
- Widen before doubling in fixed-width languages. For example, a signed 32-bit value can overflow when multiplied by 2.

## Follow-ups

- *Merge sort:* before merging two sorted halves, count pairs with `left > 2 * right` using a moving pointer, then merge.
- *Use a wide integer* for `2 * right` to avoid overflow.
- *Alternative:* a Fenwick tree over compressed values.
