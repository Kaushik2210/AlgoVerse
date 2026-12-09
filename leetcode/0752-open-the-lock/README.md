# 752. Open the Lock

**Commonly asked at:** Google, Meta

You have a lock with 4 circular wheels, each showing a digit from `0` to `9`. Each wheel can be turned one click up or down (`9` wraps to `0` and `0` wraps to `9`). The lock starts at `"0000"`.

You're given a list `deadends` — combinations that, if the lock ever displays one, it locks permanently and can't be turned any further. You're also given a `target` combination. Return the minimum number of turns needed to reach `target` from `"0000"`, or `-1` if it's impossible.

**Example 1:**
```
Input: deadends = ["0201","0101","0102","1212","2002"], target = "0202"
Output: 6
Explanation: 0000 -> 1000 -> 1100 -> 1200 -> 1201 -> 1202 -> 0202
```

**Example 2:**
```
Input: deadends = ["8888"], target = "0009"
Output: 1
Explanation: turn the last wheel down once to go from 0000 to 0009.
```

**Example 3:**
```
Input: deadends = ["8887","8889","8878","8898","8788","8988","7888","9888"], target = "8888"
Output: -1
Explanation: every combination reachable in one turn from 0000 that could lead toward 8888 is blocked off.
```

**Constraints:**
- `1 <= deadends.length <= 500`
- `deadends[i].length == 4`
- `target.length == 4`
- `target` is not in `deadends`
- `target` and every value in `deadends` consist of digits only

## Approach

Every combination is just a 4-digit string, and turning any one wheel one click gives exactly 8 neighboring combinations (each of the 4 positions can go up or down by one, with wraparound between `9` and `0`). That's a graph with at most 10,000 nodes where edges connect states one turn apart — and "minimum number of turns" is just shortest path in an unweighted graph, which is BFS.

The Python solution searches from both ends. Reject a blocked endpoint before starting. Start a frontier at each endpoint, then expand one full level from the smaller frontier. Count one more turn for each expanded layer. The first neighbor found in the opposite frontier completes a shortest path, since each frontier represents one distance layer from its endpoint.

Store states as integers from 0 to 9999 and mark blocked or already discovered states in a byte array. Leading zeroes are implicit: the place values 1, 10, 100, and 1000 still represent all four wheels. A digit moving from 9 to 0 subtracts nine times its place value. A digit moving from 0 to 9 adds nine times that place value.

**Time complexity:** O(10^4 * 8) in the worst case, since each of the 10,000 states has eight neighbors.
**Space complexity:** O(10^4) for the flags and two frontiers.

## Walkthrough

Let `deadends = ["0009"]` and `target = "0008"`. Two backward turns of the last wheel would be shortest if the intermediate state `0009` were allowed. Instead, BFS can find this detour.

```text
0000 -> 1000 -> 1009 -> 1008 -> 0008
```

The last wheel needs at least two turns. A route using a different wheel must also turn that wheel away from 0 and back again, which adds at least two turns. Staying on the last wheel alone requires eight forward turns. The four-turn detour is therefore optimal.

## Common mistakes

- Use wraparound in both directions. Turning 0 backward reaches 9.
- Reject blocked endpoints first. During expansion, check the opposite frontier before the unavailable array, since discovered states in that frontier are already marked.

## Follow-ups

- *Each state has 8 neighbours:* turn any of 4 wheels up or down, wrapping 9 to 0.
- *Dead ends are blocked* from the start, and if `0000` is a dead end the answer is -1.
- *Bidirectional search* shrinks the explored set.
