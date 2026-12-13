# 1172. Dinner Plate Stacks

**Commonly asked at:** Google

You have an infinite number of stacks arranged in a row, all with the same fixed `capacity`. Implement the `DinnerPlates` class:

- `DinnerPlates(capacity)` — initializes with the given per-stack capacity.
- `void push(val)` — pushes `val` onto the **leftmost** stack that isn't at capacity, creating a new stack at the end if every existing stack is full.
- `int pop()` — pops and returns the top value of the **rightmost** non-empty stack, or -1 if all stacks are empty.
- `int popAtStack(index)` — pops and returns the top value of the stack at `index`, or -1 if that stack is empty (or doesn't exist).

**Example:**
```
Input:
["DinnerPlates", "push", "push", "push", "push", "push", "popAtStack", "push", "push", "popAtStack", "popAtStack", "pop", "pop", "pop", "pop", "pop"]
[[2], [1], [2], [3], [4], [5], [0], [20], [21], [0], [2], [], [], [], [], []]

Output:
[null, null, null, null, null, null, 2, null, null, 20, 21, 5, 4, 3, 1, -1]

Explanation:
DinnerPlates D = DinnerPlates(2);
D.push(1); D.push(2); D.push(3); D.push(4); D.push(5); // stacks: [1,2] [3,4] [5]
D.popAtStack(0);   // returns 2, stacks: [1] [3,4] [5]
D.push(20);        // stacks: [1,20] [3,4] [5] (leftmost stack with room)
D.push(21);        // stacks: [1,20] [3,4] [5,21]
D.popAtStack(0);    // returns 20
D.popAtStack(2);    // returns 21
D.pop();           // returns 5
D.pop();           // returns 4
D.pop();           // returns 3
D.pop();           // returns 1
D.pop();           // returns -1, everything empty
```

**Constraints:**
- 1 <= capacity <= 2 * 10^4
- 1 <= val <= 2 * 10^5
- 0 <= index <= 10^5
- At most 2 * 10^5 calls total to push, pop, and popAtStack

## Approach

The obvious brute force — scanning left to right on every `push` to find the first non-full stack — is O(number of stacks) per push, and with up to 2*10^5 calls that's too slow if there end up being many stacks.

Keep a list of stacks and a min-heap with one index per non-full stack. `push` first discards heap entries for stacks already trimmed from the right. Then it removes the smallest available index and pushes the plate there. If the heap is empty, it appends a new stack. It puts the chosen index back on the heap only if the stack still has room.

`popAtStack(index)` adds the index to the heap only when its stack was full before the pop. Remove empty stacks immediately from the right after a pop. Keep interior gaps, since their indices are still meaningful. Now `pop()` can delegate directly to the last index.

Trimmed indices can remain in the heap until they reach the top. When the heap grows beyond twice the number of active stack positions, filter out stale indices and heapify again. Since there is at most one live entry per stack, such a rebuild eliminates more than half the old entries. Appending a new stack still requires the heap to be empty, so stale indices cannot collide with a reused index.

**Time complexity:** O(log(n + 1)) amortized per operation for n peak stack positions. Each created slot can be trimmed once, and each stale entry pays for its eventual removal.
**Space complexity:** O(n + p) at a snapshot, for n retained stack positions and p stored plates.

The Java and C++ versions store the same available indices in an ordered set. Each index appears at most once, and trimming removes its entry immediately. The set operations and the same amortized trimming bound give O(log(n + 1)) time per operation.

## Walkthrough

Use capacity 2. Push 1 through 5 to create `[1,2] [3,4] [5]`. Calling `popAtStack(0)` returns 2, and `push(6)` fills that same slot. Then `pop()` returns 5 and removes the now-empty last stack. The next `pop()` returns 4 from stack 1.

## Common mistakes

- Push into the leftmost stack with capacity. Appending to the right would leave a usable gap.
- Add a popped stack's index only when the stack was previously full. Repeated pushes and pops on one stack can otherwise accumulate duplicate heap entries.
- Discard trimmed indices when they reach the heap top, before appending a new stack.

## Follow-ups

- *Min-heap of non-full stack indices* for `push`, and the rightmost non-empty stack for `pop`.
- *Lazy deletion:* skip heap entries that became stale.
