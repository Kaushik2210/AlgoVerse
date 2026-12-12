# 218. The Skyline Problem

**Commonly asked at:** Google, Amazon, LinkedIn, Two Sigma

A city's skyline is the outer contour of the silhouette formed by all the buildings in that city when viewed from a distance. Given the locations and heights of all the buildings, return the skyline formed by these buildings collectively.

The geometric information of each building is given in the array `buildings` where `buildings[i] = [lefti, righti, heighti]`:
- `lefti` is the x coordinate of the left edge of the `i`th building.
- `righti` is the x coordinate of the right edge of the `i`th building.
- `heighti` is the height of the `i`th building.

The skyline should be represented as a list of "key points" sorted by their x-coordinate in the form `[[x1,y1],[x2,y2],...]`. Each key point is the left endpoint of some horizontal segment in the skyline except the last point in the list, which always has a y-coordinate of `0` and is used to mark the skyline's termination.

**Example 1:**
```
Input: buildings = [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]
Output: [[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]
```

**Example 2:**
```
Input: buildings = [[0,2,3],[2,5,3]]
Output: [[0,3],[5,0]]
```

**Constraints:**
- 1 <= buildings.length <= 10^4
- 0 <= lefti < righti <= 2^31 - 1
- 1 <= heighti <= 2^31 - 1
- buildings is sorted by lefti in non-decreasing order.

## Approach

The skyline height is the tallest building that covers the current coordinate. Sweep over building starts in order and keep a max-heap keyed by height. A heap entry remains eligible only while its right edge is greater than the sweep coordinate.

The Python sweep chooses the next building start or the end of the current tallest building, whichever comes first. A shorter building ending while the tallest one remains active cannot change the skyline. At each chosen coordinate, add all buildings starting there, then discard expired buildings from the heap top. Record a point only when the maximum changes.

The Java and C++ tabs sort the start and end events, then update an ordered collection of active heights. Apply all events at each x-coordinate before checking the new maximum. Grouping tied events keeps a shared endpoint from creating a spurious drop or rise. This version also takes O(n log n) time and O(n) auxiliary space.

**Time complexity:** O(n log n), including sorting the starts and pushing and popping each building once.
**Space complexity:** O(n) for the sorted building references and the heap, excluding the result.

## Walkthrough

For buildings `[2,9,10]` and `[3,7,15]`, the starts produce `[2,10]` and `[3,15]`. When the height-15 building ends at 7, its neighbor still covers that coordinate, so record `[7,10]`. At 9 the last building ends and the skyline drops to zero: `[9,0]`.

For adjacent buildings `[0,2,3]` and `[2,5,3]`, process both edges at 2 before recording the height. The skyline stays at 3, so the only points are `[0,3]` and `[5,0]`.

## Common mistakes

- A building ending at `x` no longer counts at `x`.
- Process all starts and expirations at a coordinate before recording its height.
- When the tallest building ends, keep popping expired entries until the top is active.

## Follow-ups

- Divide and conquer can compute the same result by merging two partial skylines.
