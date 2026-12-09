# 350. Intersection of Two Arrays II

**Commonly asked at:** Meta, Amazon

Given two integer arrays `nums1` and `nums2`, return an array of their intersection. Each element in the result must appear as many times as it shows up in both arrays (so duplicates matter here, unlike problem 349). The result can be in any order.

**Example 1:**
```
Input: nums1 = [1,2,2,1], nums2 = [2,2]
Output: [2,2]
```

**Example 2:**
```
Input: nums1 = [4,9,5], nums2 = [9,4,9,8]
Output: [4,9]
Explanation: [9,4] is also accepted.
```

**Constraints:**
- 1 <= nums1.length, nums2.length <= 1000

## Approach

Since duplicate counts now matter, plain sets throw away the exact information this problem needs. The fix is to count occurrences instead of just tracking presence — build a frequency map (`Counter` or a plain hash map) of every value in `nums1`, then walk `nums2` once: for each value that still has a positive remaining count in the map, add it to the result and decrement its count. Decrementing (rather than just checking membership) is what caps each value's appearances in the output at the minimum of its counts in the two arrays — once `nums1`'s supply of a value is used up, further occurrences of that value in `nums2` are correctly skipped.

To keep the hash map as small as possible, build it from the shorter of the two arrays and iterate over the longer one — a minor but easy optimization since it doesn't change the logic, only which array plays which role.

**Time complexity:** O(n + m) — one pass to build the frequency map, one pass to consume it while scanning the other array.

**Space complexity:** O(min(n, m)) for the frequency map, built from the smaller array.

## Walkthrough

Count `nums1 = [2,2,5]`, then scan `nums2 = [2,5,5,2]` in order.

```text
read    action          remaining 2s    remaining 5s
2       match           1               1
5       match           1               0
5       skip            1               0
2       match           0               0
```

The intersection contains two copies of 2 and one copy of 5. The scan returns `[2,5,2]`, and the problem accepts any output order.

## Common mistakes

- Decrement a count after each match. The second 5 in the scan must not reuse the one available copy.
- Keep multiplicities. Intersecting two sets would lose the second copy of 2.

## Follow-ups

- *Both sorted:* two pointers need no extra memory.
- *One array too large for memory:* count the smaller one in a map and stream the large one.
