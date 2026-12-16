# 149. Max Points on a Line

**Commonly asked at:** LinkedIn, Google

You're given an array `points` where `points[i] = [xi, yi]` represents a point on the X-Y plane. Return the maximum number of points that all lie on the same straight line.

**Example 1:**
```
Input: points = [[1,1],[2,2],[3,3]]
Output: 3
Explanation: All three points lie on the line y = x.
```

**Example 2:**
```
Input: points = [[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]
Output: 4
```

**Constraints:**
- 1 <= points.length <= 300
- points[i].length == 2
- -10^4 <= xi, yi <= 10^4
- All points are distinct

## Approach

Checking every possible line by trying every subset of points is way too slow. A cleaner way to leverage geometry: any line is fully determined by the *slope* it has relative to some fixed point on it. So fix each point in turn as an "anchor," and for every other point compute the slope of the line connecting it to the anchor. Points sharing the same slope relative to the same anchor all lie on one line through that anchor. Count how many points share each slope value (using a hash map), and the largest count (plus 1 for the anchor itself) is the best line through that anchor. Track the best answer across all anchors.

The tricky part is representing "slope" in a way that's hashable and avoids floating-point precision issues. Instead of computing `dy / dx` as a float, reduce the pair `(dx, dy)` to lowest terms using their GCD and use that normalized pair as the map key. Also normalize the sign (e.g. always keep `dx` non-negative, flipping both signs if needed) so that `(dx, dy)` and `(-dx, -dy)` — which represent the same slope — hash to the same key. A vertical line needs special-casing since `dx = 0` (normalize it to a sentinel like `(0, 1)` — deliberately distinct from what a horizontal line's `(dx, dy)` reduces to, `(1, 0)`, so the two cases can never collide in the map). LeetCode supplies distinct coordinates.

Consider only points after the current anchor. The first input point on any line already sees the rest of that line. Once the suffix has no more points than the current best, later anchors cannot improve it. Coincident coordinates, if present, belong to every line through the anchor, so count them separately.

**Time complexity:** O(n^2) direction calculations in the worst case, each with a bounded-coordinate GCD.
**Space complexity:** O(n) for the direction counts at one anchor.

## Walkthrough

Use `points = [[2, 2], [0, 3], [4, 1], [6, 0], [2, 5]]`. From the first anchor `(2, 2)`, the point `(0, 3)` gives the difference pair `(-2, 1)`. Flipping both signs makes the key `(2, -1)`.

The point `(4, 1)` yields that key directly. The point `(6, 0)` gives `(4, -2)`, which reduces to the same pair after division by the GCD `2`. The bucket reaches three, so including the anchor brings `best` to four. The point `(2, 5)` enters the vertical bucket `(0, 1)`.

Only four points remain after the first anchor, so no later anchor can improve the answer of `4`.

## Common mistakes

- Divide both differences by their GCD and flip both signs when the reduced `dx` is negative so opposite directions share a key.
- Reserve `(0, 1)` for vertical lines and count it using the same bucket update as other slopes.
- Include the anchor and any coincident points in the best bucket total. Start a fresh map whenever the anchor changes.

## Follow-ups

- *Avoid floating point:* represent the slope as a reduced pair `(dy / g, dx / g)` with a fixed sign convention.
- *Per anchor point:* count slopes in a map. Duplicates of the anchor count toward every line.
