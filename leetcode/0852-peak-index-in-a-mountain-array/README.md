# 852. Peak Index in a Mountain Array

**Commonly asked at:** Amazon, Google

An array is a "mountain" if it strictly increases up to some peak index and then strictly decreases after it (there's at least one element on each side of the peak). Given such a mountain array `arr`, return the peak index.

**Example 1:**
```
Input: arr = [0,1,0]
Output: 1
```

**Example 2:**
```
Input: arr = [0,2,1,0]
Output: 1
```

**Example 3:**
```
Input: arr = [0,10,5,2]
Output: 1
```

**Constraints:**
- 3 <= arr.length <= 10^5
- It's guaranteed to be a valid mountain array

## Approach

Scanning left to right and stopping at the first element that's bigger than the next one finds the peak in O(n), but the strictly-increasing-then-strictly-decreasing shape means there's a sharper tool available: at any index, comparing it to its neighbor tells you unambiguously which half of the array the peak is in, so binary search applies directly.

At each midpoint `mid`, compare `arr[mid]` to `arr[mid + 1]`:
- If `arr[mid] < arr[mid + 1]`, you're still on the increasing slope (or at a point before the peak), so the peak must be strictly to the right — move `lo = mid + 1`.
- If `arr[mid] > arr[mid + 1]`, you're on the decreasing slope or sitting on the peak itself, so the peak is at `mid` or to its left — move `hi = mid`.

Keep narrowing `[lo, hi]` until they meet; that index is the peak. Because the array is guaranteed to be a strict mountain (no plateaus), every comparison is decisive and the search converges cleanly.

**Time complexity:** O(log n) — binary search.

**Space complexity:** O(1).

## Walkthrough

For `arr = [0, 4, 9, 12, 7, 3, 1]`, start with the inclusive index range `[0, 6]`.

| Range | Midpoint comparison | Next range |
| --- | --- | --- |
| `[0, 6]` | `12 > 7` at indices `3, 4` | `[0, 3]` |
| `[0, 3]` | `4 < 9` at indices `1, 2` | `[2, 3]` |
| `[2, 3]` | `9 < 12` at indices `2, 3` | `[3, 3]` |

The remaining index is `3`, where the peak value is `12`.

## Common mistakes

- Keep `mid` on a descent. The first comparison already lands on the peak, so setting `hi = mid - 1` would lose it.
- Use a loop that stops when the bounds meet. With `lo < hi`, the midpoint is always below `hi` and `mid + 1` is safe.
- Return the index. The value `12` is the peak's contents.

## Follow-ups

- *Binary search:* if `arr[mid] < arr[mid + 1]`, the peak is to the right, otherwise it is at `mid` or to the left.
- *Ternary search also works,* but the neighbour comparison is simpler.
