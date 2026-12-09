# 841. Keys and Rooms

**Commonly asked at:** Google, Amazon

There are `n` rooms labeled `0` to `n - 1`, and all of them are locked except room `0`. Each room has a list of keys, `rooms[i]`, and each key opens exactly one other room. You start in room `0`. Return `true` if you can visit every room, `false` otherwise.

**Example 1:**
```
Input: rooms = [[1],[2],[3],[]]
Output: true
Explanation: Start in room 0, grab key 1, go to room 1, grab key 2, go to room 2, grab key 3, go to room 3.
```

**Example 2:**
```
Input: rooms = [[1,3],[3,0,1],[2],[0]]
Output: false
Explanation: Room 2 is never unlocked.
```

**Constraints:**
- n == rooms.length
- 2 <= n <= 1000
- 0 <= rooms[i].length <= 1000
- 0 <= rooms[i][j] < n
- All values of rooms[i] are unique

## Approach

Strip away the room-and-key story and this is just graph reachability again: treat each room as a node, and each key inside a room as a directed edge to the room it opens. Starting from room 0, can you reach every other node?

Do a DFS (or BFS) starting at room 0. Mark it visited, then for every key found inside, visit that room too if it hasn't been opened yet — collecting its keys in turn, and so on. This is exactly graph traversal; there's no need to simulate "carrying" keys around or worry about which key came from which room, because once a room is visited its keys are permanently available.

At the end, check whether the number of visited rooms equals `n`. If any room was never reached, it means no chain of keys starting from room 0 ever unlocks it, so the answer is `false`.

**Time complexity:** O(n + k) where k is the total number of keys across all rooms — each room is visited once and each key is looked at once.

**Space complexity:** O(n) for the visited set and recursion/queue.

## Walkthrough

Take `rooms = [[1, 3], [2], [0, 3], [2]]`. Room `0` is open, so mark it visited and push it onto the stack. Popping it discovers `1` and `3`. The stack takes `3` next and discovers `2`. Room `2` points back to already discovered rooms `0` and `3`, and room `1` also points to the already discovered room `2`. The discovery order is `0, 1, 3, 2`, so the answer is `true`.

## Common mistakes

- Mark a room when you put it on the stack. Then a second key to that room can be skipped even if its stack entry is still waiting.
- Start the traversal at room `0`. A separate cycle of locked rooms cannot unlock itself.
- Follow keys in the direction they are given. A key to room `2` in room `1` does not grant access to room `1` from room `2`.

## Follow-ups

- *Search from room 0* and compare the visited count with the number of rooms.
- *Directed edges:* a key opens a room, but nothing opens the room you came from.
