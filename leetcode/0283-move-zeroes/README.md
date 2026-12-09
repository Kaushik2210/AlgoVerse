# 283. Move Zeroes

**Commonly asked at:** Amazon, Meta

You're given an integer array `nums`. Move all the zeroes to the end of the array while keeping the relative order of the non-zero elements, doing it in place without making a copy of the array.

**Example 1:**
```
Input: nums = [0,1,0,3,12]
Output: [1,3,12,0,0]
```

**Example 2:**
```
Input: nums = [0]
Output: [0]
```

**Constraints:**
- 1 <= nums.length <= 10^4

## Approach

This is a two-pointer partitioning problem: everything before `slow` should end up non-zero, everything from `slow` onward hasn't been decided yet.

`fast` scans through the whole array. Whenever it finds a non-zero value, that value belongs in the non-zero region, so swap it into position `slow` and advance `slow`. If `nums[fast]` is already at `slow` (no zeros seen yet), the swap is a harmless no-op; once a zero has been skipped over, the swap is what pulls the next non-zero value forward while pushing the zero back toward the end.

Swapping instead of just overwriting is what keeps this correct without extra bookkeeping — the zero that gets displaced by the swap simply lands wherever `nums[fast]` used to be, which is always further right than `slow`, so it naturally drifts toward the end as the algorithm continues.

When both pointers already refer to the same nonzero, Python advances the write pointer without swapping. An input with no zeroes therefore performs no writes.

**Time complexity:** O(n) — one pass with two pointers.

**Space complexity:** O(1) — done in place with a couple of index variables.

## Walkthrough

Start with `[0,4,0,2,4]`. The write pointer marks the next position for a nonzero value.

```text
read index    value moved    array after the swap
1             4              [4,0,0,2,4]
3             2              [4,2,0,0,4]
4             4              [4,2,4,0,0]
```

The read pointer passes zeroes without moving the write pointer. The nonzero order remains 4, 2, 4.

## Common mistakes

- Move the write pointer only after handling a nonzero value. Advancing it for zeroes would leave gaps in the compacted prefix.
- Scan from left to right while filling the compacted prefix. Swapping zeroes with elements from the end can reorder the nonzero values.

## Follow-ups

- *Swap only when needed:* when the read and write pointers are equal, skip the swap to avoid pointless writes.
- *Order of non-zeros* must stay unchanged, so a two-ended swap does not work.
