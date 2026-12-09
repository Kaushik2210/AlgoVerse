# 702. Search in a Sorted Array of Unknown Size

**Commonly asked at:** Google, Facebook

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against a hand-built mock of the `ArrayReader` API.

You're given an integer array sorted in ascending order, but its size isn't known to you. You can't access it directly — instead you're given a `reader` object (`ArrayReader`) with `reader.get(index)`, which returns the value at `index`, or `2^31 - 1` if `index` is out of bounds. Given a `target`, return its index in the array, or `-1` if it's not present. Your solution must run in O(log n).

**Example 1:**
```
Input: array = [-1, 0, 3, 5, 9, 12], target = 9
Output: 4
Explanation: 9 exists in array and its index is 4.
```

**Example 2:**
```
Input: array = [-1, 0, 3, 5, 9, 12], target = 2
Output: -1
Explanation: 2 does not exist in array so return -1.
```

**Constraints:**
- 1 <= array.length <= 10^4
- -10^4 <= array[i], target <= 10^4
- array is sorted in ascending order
- All values in array are unique

## Approach

Normal binary search needs to know `hi` up front, but here the array's length is hidden. Scanning linearly with `get` to find the end first would be O(n), which blows the required O(log n) bound. The fix is exponential (galloping) search: find a bound that's guaranteed to overshoot the target (or fall past the end of the array) in O(log n) steps instead of O(n).

Probe indices 1, 2, 4, 8, and so on. On an exact match, return immediately. When a probe is below the target, all indices through that probe can be excluded. When a probe is above the target, exclude that index and everything after it. Run binary search on the indices still unresolved. Index zero remains in the initial search range until a lower probe rules it out.

An out-of-bounds read returns `2^31 - 1`, greater than every valid target. It can therefore serve as the first probe above the target.

**Time complexity:** O(log(n + 1)) API calls for an array of length n.
**Space complexity:** O(1).

## Walkthrough

For target 14 in `[1,4,7,11,14,19]`, probes 1 and 2 return 4 and 7. Probe 4 matches, so return 4 after three API calls.

For target 20 in the same array, the probe at 4 is below the target and the one at 8 returns the sentinel. Search only indices 5 through 7. Index 6 returns the sentinel, then index 5 returns 19. The remaining range is empty, so return -1.

## Common mistakes

- Handle an exact match during expansion. The target can be at a power-of-two index.
- Preserve index zero when the first probe is already too large.
- Exclude the last probed indices from the binary-search range once their values are known.

## Follow-ups

- *Find a bound:* double the right index until the value there is at least the target. Then binary search inside.
- *Cost:* O(log position of the target).
