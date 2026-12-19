# 447. Number of Boomerangs

**Commonly asked at:** Google, Bloomberg

You're given `n` points on a plane, all with distinct coordinate pairs. A boomerang is a tuple of points `(i, j, k)` such that the distance between `i` and `j` equals the distance between `i` and `k` (the order of `j` and `k` matters — `(i, j, k)` and `(i, k, j)` count separately). Return the number of boomerangs.

**Example 1:**
```
Input: points = [[0,0],[1,0],[2,0]]
Output: 2
Explanation: The boomerangs are [[1,0],[0,0],[2,0]] and [[1,0],[2,0],[0,0]]
```

**Example 2:**
```
Input: points = [[1,1]]
Output: 0
```

**Constraints:**
- n == points.length
- 1 <= n <= 500

## Approach

Checking every ordered triple directly is O(n^3), which is unnecessary — the problem only cares about distances *from* a fixed pivot point `i`, so it decomposes per-pivot.

For each point `i` acting as the pivot, compute its squared distance (no need for an actual sqrt — equal squared distances mean equal distances) to every point, including the pivot, and tally how many points land at each distance in a hash map. If `count` points sit at some particular distance from `i`, any ordered pair of two *different* ones among them forms a valid boomerang with `i` first — that's `count * (count - 1)` ordered pairs (choose the `j` slot count ways, the `k` slot count-1 remaining ways). Sum that over every distance bucket and every pivot.

Verified against `[[0,0],[1,0],[2,0]]` -> 2 (pivot (1,0) is equidistant from the other two), `[[1,1]]` -> 0 (not enough points), and `[[1,1],[2,2],[3,3]]` -> 2 (pivot (2,2) is equidistant from the other two, same shape as example 1).

**Time complexity:** O(n^2) — for each of the n pivots, an O(n) pass over every other point.

**Space complexity:** O(n) for the per-pivot distance-count map.

## Walkthrough

Use the four corners `[[0,0],[0,2],[2,0],[2,2]]`. At pivot `[0,0]`, the code records squared distance 0 once (the pivot itself), distance 4 twice (the adjacent corners), and distance 8 once (the opposite corner).

The distance-4 bucket contributes `2 * 1 = 2`, one for each ordering of the adjacent corners. Each remaining pivot has the same bucket sizes and contributes two more boomerangs. The function returns `8`.

## Common mistakes

- Widen coordinate differences before squaring when adapting the calculation to larger coordinates.
- Reset the distance counts for each pivot so each pair shares the same starting point.
- Multiply the bucket size by one less than itself to count ordered pairs of distinct points.

## Follow-ups

- *Per point:* count other points at each squared distance. A group of `c` equal-distance points forms `c * (c - 1)` ordered pairs.
- *Squared distances* avoid floating-point comparison.
