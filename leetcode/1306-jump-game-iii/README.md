# 1306. Jump Game III

**Commonly asked at:** Amazon, Google, Microsoft

You're given a zero-indexed array of non-negative integers `arr` and a starting index `start`. From index `i` you may jump to `i + arr[i]` or `i - arr[i]`, as long as the destination is still inside the array bounds. Return `true` if you can reach any index in the array holding the value 0.

**Example 1:**
```
Input: arr = [4,2,3,0,3,1,2], start = 5
Output: true
Explanation: 5 -> 4 -> 1 -> 3, and arr[3] == 0.
```

**Example 2:**
```
Input: arr = [4,2,3,0,3,1,2], start = 0
Output: true
Explanation: 0 -> 4 -> 1 -> 3, and arr[3] == 0.
```

**Example 3:**
```
Input: arr = [3,0,2,1,2], start = 2
Output: false
```

**Constraints:**
- 1 <= arr.length <= 5*10^4
- 0 <= arr[i] < arr.length
- 0 <= start < arr.length

## Approach

Treat each index as a graph node with up to two outgoing edges, one in each jump direction. The Python solution explores with an explicit stack so a long chain of valid jumps does not consume Python call frames.

Mark the start visited and put it on the stack. Whenever a popped index holds zero, return true. Otherwise push each valid unseen destination onto the stack and mark it visited immediately. If the stack empties, every reachable index has been examined.

**Time complexity:** O(n), since each index enters the stack at most once.

**Space complexity:** O(n) for the visited array and the stack.

## Walkthrough

Use `arr = [2, 2, 2, 0, 1]` with `start = 0`. Jump from index `0` to `2`, then from `2` to `4`. At index `4`, the forward jump leaves the array, but the backward jump lands on index `3`, whose value is `0`. Return `true`.

For `arr = [2, 1, 2, 0]` with the same start, the only in-bounds jumps from reachable indices are `0 → 2 → 0`. The zero at index `3` is unreachable.

## Common mistakes

- Use the array value as the jump length and test the destination's value for zero.
- Mark the source visited before following its jumps so a cycle cannot restart the search from the same index.
- Check both directions. In the first example the last valid jump goes backward.

## Follow-ups

- *Space-free marking:* flip the sign of a visited cell in the array instead of keeping a separate set, if mutating the input is allowed.
- *Why visited is needed:* without it, two cells can bounce between each other forever.
