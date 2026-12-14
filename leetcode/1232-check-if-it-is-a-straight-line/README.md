# 1232. Check If It Is a Straight Line

**Commonly asked at:** Google, Amazon

You're given an array of `coordinates`, where `coordinates[i] = [x, y]`. Return `true` if these points all lie on one straight line.

**Example 1:**
```
Input: coordinates = [[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]
Output: true
```

**Example 2:**
```
Input: coordinates = [[1,1],[2,2],[3,4],[4,5],[5,6],[7,7]]
Output: false
```

**Constraints:**
- 2 <= coordinates.length <= 1000
- coordinates[i].length == 2

## Approach

The obvious way to check three points are collinear is to compare slopes, but slope involves division, and division by zero (a vertical line) needs special-casing everywhere. Cross products sidestep that entirely.

Fix the direction vector `(dx, dy)` from the first point to the first distinct point. Ignore any copies of the anchor because they lie on every line through it. A third point `(x, y)` lies on that same line exactly when the vector from the first point to it, `(x - x0, y - y0)`, is parallel to `(dx, dy)` — and two 2D vectors are parallel exactly when their cross product is zero: `dx * (y - y0) - dy * (x - x0) == 0`. So walk every remaining point and check that cross product against the fixed direction from the first two points; the moment one doesn't line up, the answer is false.

This only uses integer multiplication and subtraction, so there's no floating-point precision to worry about, and vertical/horizontal lines fall out naturally without special cases.

Verified against both example arrays, plus a vertical line `[[0,0],[0,1],[0,5]]` -> true and a single bent point `[[0,0],[1,1],[1,0]]` -> false.

Java and C++ widen each coordinate before subtraction. They divide each direction by the greatest common divisor of its components and orient it consistently, so opposite vectors on the same line compare equal. This avoids forming products of two full-width coordinate differences.

**Time complexity:** O(n) arithmetic steps in Python. Java and C++ use O(n log Δ) steps for greatest common divisors, where Δ bounds the magnitude of a coordinate difference.

**Space complexity:** O(1) auxiliary space. The index loop reads the remaining points directly and can return on the first non-collinear point.

## Walkthrough

Take `coordinates = [[4, -2], [4, 1], [4, 7], [5, 9]]`. The first two points give a direction of `(0, 3)`. The third point gives an offset of `(0, 9)` from the first point and a cross product of `0 * 9 - 3 * 0 = 0`. The fourth point gives `(1, 11)` and `0 * 11 - 3 * 1 = -3`. The fourth point breaks collinearity, so the output is `false`.

## Common mistakes

- Check every point after the first two. Three aligned points can be followed by one that breaks the line.
- Use differences from the same anchor in both vectors. Integer cross products handle a zero horizontal difference directly.

## Follow-ups

- *Cross product with the first two points* avoids slope division and vertical-line special cases.
- *Two points* are always collinear.
