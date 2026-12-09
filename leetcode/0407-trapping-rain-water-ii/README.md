# 407. Trapping Rain Water II

**Commonly asked at:** Google, Amazon

Given an `m x n` integer matrix `heightMap` representing the height of each unit cell in a 2D elevation map, return the volume of water it can trap after raining.

**Example 1:**
```
Input: heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]
Output: 4
Explanation: After the rain, water is trapped between the blocks. We have two small ponds 1 and 2 in the image above. The total volume of water trapped is 4.
```

**Example 2:**
```
Input: heightMap = [[3,3,3,3,3],[3,2,2,2,3],[3,2,1,2,3],[3,2,2,2,3],[3,3,3,3,3]]
Output: 10
```

**Constraints:**
- m == heightMap.length
- n == heightMap[i].length
- 1 <= m, n <= 200
- 0 <= heightMap[i][j] <= 2 * 10^5

## Approach

Water can escape through any border. Put every border cell into a min-heap, using its own height as the initial water level. Python enumerates the perimeter directly, skips duplicate corners, and heapifies the entries in one pass.

Expand the lowest effective wall first. An unseen neighbor below that level traps the difference in water. Its effective height becomes the greater of its own height and the incoming wall height. Mark the neighbor immediately so another boundary cannot count the same water twice.

**Time complexity:** O(m * n log(m * n)) for the flood.
**Space complexity:** O(m * n) for the heap and visited flags.

## Walkthrough

```text
5 3 5 5
5 0 1 5
5 5 5 5
```

The lowest border has height 3. It reaches the height-zero interior cell, which holds three units. That cell continues the flood at level 3 and reaches the height-one interior cell, which holds another two units. The total is five.

## Common mistakes

- Seed all four sides so any low outlet can constrain the water.
- Carry the effective wall height while expanding, including through flooded cells.

## Follow-ups

- *Boundary heap:* start with the border cells in a min-heap. Always pop the lowest wall and fill its unvisited neighbours up to that level.
- *Why the lowest wall:* water can never rise above the weakest point on the boundary.
