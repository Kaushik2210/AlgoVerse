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

`popAtStack(index)` removes the top value if present. It adds the index to the heap only when the stack was full before the pop. A stack that already had room already has a heap entry. `pop()` trims empty stacks from the right and delegates to `popAtStack` on the rightmost remaining stack. A trimmed index can stay in the heap until it reaches the top. Appending a new stack requires an empty heap, so every stale entry is discarded before its index can be reused.

**Time complexity:** O(log(n + 1)) amortized per operation, where n is the maximum number of stack slots held at once. Each operation adds at most one heap entry, and a stale entry can be removed only once. Each tail trim is paid for by an earlier stack creation.

**Space complexity:** O(n + p), where p is the number of stored plates. Stack slots and heap entries use O(n) space, and the heap has at most one entry per index, including trimmed indices awaiting cleanup.

## Walkthrough

Use stack capacity 2. Push 1 through 5 to get three stacks, then alternate direct and rightmost pops.

```text
operation                  result    stacks (left to right)
push 1, 2, 3, 4, 5         -         [1,2] [3,4] [5]
popAtStack(0)              2         [1] [3,4] [5]
push(6)                    -         [1,6] [3,4] [5]
pop()                      5         [1,6] [3,4] []
pop()                      4         [1,6] [3]
```

The push fills the newly opened slot at stack 0 even though stack 2 also has room. After removing 5, the next rightmost pop skips the empty final stack.

## Common mistakes

- Push into the leftmost stack with capacity. Appending to the right would leave a usable gap.
- Add a popped stack's index only when the stack was previously full. Repeated pushes and pops on one stack can otherwise accumulate duplicate heap entries.
- Discard trimmed indices when they reach the heap top, before appending a new stack.
