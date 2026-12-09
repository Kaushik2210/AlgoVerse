# 1670. Design Front Middle Back Queue

**Commonly asked at:** Amazon, Google

Design a queue that supports push and pop from the front, the middle, and the back. Implement the `FrontMiddleBackQueue` class:

- `FrontMiddleBackQueue()` — initializes the queue.
- `void pushFront(val)` / `void pushMiddle(val)` / `void pushBack(val)` — insert `val` at the front / middle / back.
- `int popFront()` / `int popMiddle()` / `int popBack()` — remove and return the value at the front / middle / back, or -1 if the queue is empty.

For a queue of current length `n`, `pushMiddle` inserts at zero-based index `n // 2`. For a nonempty queue, `popMiddle` removes index `(n - 1) // 2`, the earlier of the two middle elements when `n` is even.

**Example:**
```
Input:
["FrontMiddleBackQueue", "pushFront", "pushBack", "pushMiddle", "pushMiddle", "popFront", "popMiddle", "popMiddle", "popBack", "popFront"]
[[], [1], [2], [3], [4], [], [], [], [], []]

Output:
[null, null, null, null, null, 1, 3, 4, 2, -1]

Explanation:
FrontMiddleBackQueue q = new FrontMiddleBackQueue();
q.pushFront(1);   // [1]
q.pushBack(2);    // [1, 2]
q.pushMiddle(3);  // [1, 3, 2]
q.pushMiddle(4);  // [1, 4, 3, 2]
q.popFront();     // returns 1 -> [4, 3, 2]
q.popMiddle();    // returns 3 -> [4, 2]
q.popMiddle();    // returns 4 -> [2]
q.popBack();      // returns 2 -> []
q.popFront();     // returns -1
```

**Constraints:**
- 1 <= val <= 10^9
- At most 1000 calls total to the six operations

## Approach

An array-backed list would make front/middle inserts and removes O(n) each due to shifting elements. To get O(1) operations, keep **two deques**, `left` and `right`, that together represent the queue front-to-back as `left` followed by `right` — and maintain the invariant that `len(left)` is always either equal to `len(right)` or exactly one more. That invariant is exactly what pins "the middle" to the boundary between the two deques: if `left` is one longer, its last element is the unique middle; if they're equal, the true middle-left element is still the last element of `left` (the boundary splits an even-length queue evenly).

Every operation reduces to a deque push/pop at one end, followed by a rebalancing step that moves at most one element across the boundary to restore the invariant:
- `pushFront`/`pushBack` just push at the outer end of `left`/`right`, then rebalance.
- `pushMiddle` needs the new value to land as the last element of `left` (the left-of-two-middles rule) — if `left` is currently strictly longer than `right`, first shift `left`'s last element over to `right`'s front to make room, then append the new value onto `left`, then rebalance.
- `popFront`/`popBack` pop from the outer end of whichever deque is non-empty at that side, then rebalance.
- On a nonempty queue, `popMiddle` removes the last element of `left` and rebalances. The invariant guarantees that `left` holds the middle element.

Rebalancing itself is just: if `left` got too long, move its last element to the front of `right`; if `right` got longer than `left`, move its first element to the back of `left`. Each call moves at most one element, so it's O(1).

**Time complexity:** O(1) for every operation — each push/pop touches a deque end plus at most one rebalancing move.

**Space complexity:** O(n) to hold the n stored elements across the two deques.

## Walkthrough

Start with an empty `FrontMiddleBackQueue()`. The deques below are listed in front-to-back order.

1. `pushBack(8)` gives `left = [8]` and `right = []`.
2. `pushFront(2)` shifts `8` into the right deque, giving `left = [2]` and `right = [8]`.
3. `pushMiddle(5)` gives `left = [2, 5]` and `right = [8]`. Then `pushMiddle(3)` moves `5` to the front of the right deque and gives `left = [2, 3]` and `right = [5, 8]`.
4. `popMiddle()` returns `3`. Rebalancing moves `5` to the left deque, giving `left = [2, 5]` and `right = [8]`.
5. `popBack()`, `popFront()`, and `popMiddle()` return `8`, `2`, and `5`, emptying the queue.

The popped values are `[3, 8, 2, 5]`.

## Common mistakes

- For an even-length queue, pop the earlier middle element from the end of the left deque.
- Before a middle push with an odd queue length, move the old middle to the front of the right deque.
- After each operation, check that the left deque has the same length as the right deque or one extra element.

## Follow-ups

- *Two deques:* keep the front half no longer than the back half, rebalancing after each operation.
- *Middle pop/push* then touches only the ends of the halves.
