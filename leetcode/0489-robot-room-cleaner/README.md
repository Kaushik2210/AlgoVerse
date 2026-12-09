# 489. Robot Room Cleaner

**Commonly asked at:** Google, Amazon

*Note: this is a LeetCode Premium (subscriber-only) problem, not freely accessible on LeetCode. It's included here anyway since it's a distinctive DFS-with-no-global-coordinates exercise not covered by any other traversal problem in this set.*

You control a robot cleaner in a room modeled as an `m x n` grid, where `1` marks open floor and `0` marks a wall or obstacle. The robot starts at an unknown open cell facing up, but you don't get the grid, your position, or your orientation directly — you can only interact with the robot through four API calls:
- `move()`: attempts to move one cell forward; returns `true` and moves if the cell ahead is open, otherwise returns `false` and stays put.
- `turnLeft()` / `turnRight()`: rotates 90 degrees in place without moving.
- `clean()`: cleans the current cell.

Design an algorithm that cleans every reachable open cell in the room, without knowing the room layout in advance.

**Example:**
```
Input: room = [[1,1,1,1,1,0,1,1],[1,1,1,1,1,1,1,1],[1,0,1,1,1,1,1,1],[0,0,0,1,0,0,0,0],[1,1,1,1,1,1,1,1]], row = 1, col = 3
Output: every open cell (every 1) gets cleaned exactly once.
Explanation: the room and starting position are only used by the judge to simulate the robot; your code never sees them directly.
```

**Constraints:**
- `1 <= room.length <= 100`
- `1 <= room[i].length <= 200`
- `room[i][j]` is either `0` or `1`
- The starting cell is always open, and every open cell is reachable from it

## Approach

This is a DFS over the room, but the room graph isn't handed to you — it has to be discovered live through `move()`, and there's no way to query "am I at (r, c)". The fix is to build a local coordinate system: treat the starting cell as `(0, 0)` and track every subsequent position relative to it, using the deltas that `move()` calls produce. As long as the robot's rotations and moves are tracked consistently, this "virtual grid" behaves exactly like a real one for the purposes of DFS.

Keep a `visited` set of these virtual coordinates and a fixed clockwise order: up, right, down, left. Clean each cell on first arrival. Each stack frame remembers the cell, its entry heading, and how many directions have been tried. Advance the parent's attempt count before moving into a new cell so it can resume after the child finishes.

A blocked or already visited neighbor takes just one right turn to advance to the next direction. A successful move delays that turn until the child finishes. At that point four clockwise turns have restored the child's entry heading. Turn around, step back to the parent, and turn around again to restore the heading used to enter the child. One final right turn advances the parent to its next neighbor.

All three implementations use an explicit stack so large connected rooms fit without deep call stacks. Each traversal starts with fresh stack and visited state.

**Time complexity:** O(N) expected with Python and Java hash sets, and O(N log N) with the ordered C++ set. All three make O(N) robot calls because each open cell has four directions to try.

**Space complexity:** O(N) for the visited set and the DFS stack.

## Walkthrough

Use `room = [[1,0],[1,1]]` with the robot at `(1,0)` facing up. The code labels that starting cell `(0,0)` in its own coordinates and cleans it.

1. Moving up succeeds, so DFS enters virtual cell `(-1,0)` and cleans physical cell `(0,0)`. The other directions there lead to walls, the edge of the room, or the visited start.
2. Backtracking turns the robot around, moves it to physical cell `(1,0)`, and turns it around again to face up. The parent's next clockwise turn makes it face right.
3. The robot moves right to physical cell `(1,1)`, cleans it, and backtracks again. The remaining directions from the start are blocked.

All three open cells are cleaned once. The robot ends at `(1,0)` facing up.

## Common mistakes

- Check the virtual neighbor against `visited` before calling `move()`.
- On return from a child, restore both the parent position and the heading used to enter the child before turning toward the next neighbor.
- Size the traversal for the full room. An open 100-by-200 grid has 20,000 cells, and a single DFS branch can run past Python's recursion limit.

## Follow-ups

- *Backtrack physically:* after exploring a neighbour, turn around, step back, and turn to the original facing so the robot's state matches the recursion.
- *Visited by relative coordinates,* since the robot's true position is unknown.
