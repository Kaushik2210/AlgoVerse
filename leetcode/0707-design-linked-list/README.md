# 707. Design Linked List

**Commonly asked at:** Amazon, Google

Design your own implementation of a linked list, using a singly or doubly linked representation. Implement the `MyLinkedList` class:

- `MyLinkedList()` — initializes an empty linked list.
- `int get(index)` — returns the value at `index`, or -1 if the index is invalid.
- `void addAtHead(val)` — inserts a node with value `val` before the first element.
- `void addAtTail(val)` — appends a node with value `val` after the last element.
- `void addAtIndex(index, val)` — inserts a node with value `val` before the node at `index`. If `index` equals the current length, the node is appended to the end. If `index` is greater than the length, nothing happens.
- `void deleteAtIndex(index)` — deletes the node at `index`, if valid.

**Example:**
```
Input:
["MyLinkedList", "addAtHead", "addAtTail", "addAtIndex", "get", "deleteAtIndex", "get"]
[[], [1], [3], [1, 2], [1], [1], [1]]

Output:
[null, null, null, null, 2, null, 3]

Explanation:
MyLinkedList list = new MyLinkedList();
list.addAtHead(1);        // list is 1
list.addAtTail(3);        // list is 1 -> 3
list.addAtIndex(1, 2);    // list is 1 -> 2 -> 3
list.get(1);              // returns 2
list.deleteAtIndex(1);    // list is 1 -> 3
list.get(1);              // returns 3
```

**Constraints:**
- 0 <= index, val <= 1000
- At most 2000 calls total to get, addAtHead, addAtTail, addAtIndex, and deleteAtIndex

## Approach

The most literal way to build this is with plain singly linked nodes: a `head` pointer, walk forward to reach an index, splice a node in by rewiring one `next` pointer. That works and is enough to pass, but `addAtTail` then costs O(n) every time since you'd have to walk to the end, and there's no cheap way to approach an index from the back.

Doing it as a **doubly linked list with dummy head/tail sentinels** removes both of those rough edges. Two sentinel nodes bookend the real data (`head.next` is the first real node, `tail.prev` is the last), so head and tail insertion are trivially "insert before `head.next`" / "insert before `tail`" — no empty-list special case needed since the sentinels are always there. Keeping an explicit `size` counter lets `get`/`addAtIndex`/`deleteAtIndex` pick whichever end is closer (`index` vs. `size - index`) and walk from there, halving the average traversal distance compared to always starting from the head. Insertion updates four links and deletion reconnects the two neighbors. An insertion at `index == size` goes immediately before the tail sentinel. The Python implementation handles that boundary with addAtTail. The Java and C++ versions still pass that index to the data-node lookup on nonempty lists.

**Time complexity:** O(1 + min(index, n - 1 - index)) to locate and process an existing data node. Inserting directly at the head or tail takes O(1).

**Space complexity:** O(n) to hold the n stored nodes, plus O(1) for the two sentinels.

## Walkthrough

Start with an empty `MyLinkedList`. Follow the stored values after each call.

1. Call `addAtIndex(0, 8)`, `addAtTail(12)`, and `addAtHead(4)`. The list grows from `[8]` to `[8, 12]` to `[4, 8, 12]`.
2. Call `get(1)` to read `8`. Then call `deleteAtIndex(2)` to remove `12`. The list becomes `[4, 8]`.
3. Call `get(2)` to read `-1` because index two is now out of bounds. Calling `get(1)` still returns `8`.

When deleting `12`, link `8` directly to the tail sentinel in both directions and reduce the size from 3 to 2. The three reads return `8`, `-1`, and `8` in order.

## Common mistakes

- Handle `addAtIndex(size, val)` through tail insertion. The index at `size` has no data node to look up.
- Update both neighboring links when deleting a node so traversal works from either end.
- Validate a read or deletion with `0 <= index < size` so a sentinel stays outside the data range.

## Follow-ups

- *Dummy head* removes the special cases for adding or deleting at index 0.
- *Check the index first:* adding at index equal to the size appends, but deleting at that index is invalid.
