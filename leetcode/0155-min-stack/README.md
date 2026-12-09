# 155. Min Stack

**Commonly asked at:** Amazon, Bloomberg, Google, Apple, Uber

Design a stack that supports push, pop, top, and retrieving the minimum element, all in **O(1)** time.

- `MinStack()` — initialize the stack object.
- `void push(int val)` — push `val` onto the stack.
- `void pop()` — remove the element on top of the stack.
- `int top()` — get the top element.
- `int getMin()` — retrieve the minimum element in the stack.

**Example:**
```
Input:
["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"]
[[], [-2], [0], [-3], [], [], [], []]

Output:
[null, null, null, null, -3, null, 0, -2]

Explanation:
MinStack minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
minStack.getMin(); // return -3
minStack.pop();
minStack.top();    // return 0
minStack.getMin(); // return -2
```

**Constraints:**
- -2^31 <= val <= 2^31 - 1
- Methods pop, top and getMin will always be called on a non-empty stack
- At most 3 * 10^4 calls will be made to push, pop, top, and getMin

## Approach

Store every pushed value in the main stack. The auxiliary stack records only changes to the minimum, as pairs of a minimum value and its current occurrence count. A lower value creates a new pair. An equal value increments the count. A larger value leaves the minimum stack alone.

When popping a value that equals the current minimum, decrement its count. Remove its pair only when no copies remain. The previous minimum is then exposed underneath.

**Time complexity:** O(1) amortized per operation.
**Space complexity:** O(n) worst case. An increasing input or repeated copies of one minimum need only one auxiliary pair.

## Walkthrough

Push `-2`, `0`, and `-3`. The auxiliary entries are `[-2, 1]` and `[-3, 1]`. Pop `-3` to expose `-2`. Push another `-2`, which raises its count to two. Popping that copy leaves count one, so the minimum stays at `-2`.

## Common mistakes

- Keep older minimum entries so they can be restored after a pop.
- Count duplicate minima. Popping one copy removes the minimum only if it was the last copy.

## Follow-ups

- *Simpler variant:* store `(value, minimum so far)` on every push. It uses O(n) space always but needs no count bookkeeping.
- *Also support the maximum:* keep a parallel structure for the maximum. Popping the maximum from the middle (LeetCode 716) needs a linked list plus a sorted structure.
