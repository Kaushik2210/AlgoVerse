# 203. Remove Linked List Elements

**Commonly asked at:** Amazon, Microsoft

Given the head of a linked list and an integer `val`, remove all the nodes whose value equals `val` and return the new head.

**Example 1:**
```
Input: head = [1,2,6,3,4,5,6], val = 6
Output: [1,2,3,4,5]
```

**Example 2:**
```
Input: head = [], val = 1
Output: []
```

**Example 3:**
```
Input: head = [7,7,7,7], val = 7
Output: []
```

**Constraints:**
- The number of nodes in the list is in the range [0, 10^4]
- 1 <= Node.val <= 50
- 0 <= val <= 50

## Approach

The fiddly part of this problem without a trick is that the head itself might need removing (possibly several matching nodes in a row at the very front), which is a different code path than removing a node in the middle. A **dummy node** placed before `head` erases that distinction: every node to remove, including the original head, now has some node before it that can just have its `next` pointer skipped forward.

Walk a pointer `cur` starting at the dummy. At each step, look ahead to `cur.next`:
- if `cur.next.val == val`, skip it by setting `cur.next = cur.next.next` (don't advance `cur` — the new `cur.next` might *also* need removing, e.g. consecutive matches);
- otherwise advance `cur = cur.next`.

Return `dummy.next` as the new head.

**Time complexity:** O(n) — one pass through the list.

**Space complexity:** O(1) — only the dummy node and a couple of pointers.

## Walkthrough

Remove all 6s from `6 -> 6 -> 2 -> 6 -> 3 -> 6`. Place a dummy node before the list and make the pointer inspect its successor.

```text
pointer at    action                         remaining values
dummy         skip the first 6               6 -> 2 -> 6 -> 3 -> 6
dummy         skip the next 6                2 -> 6 -> 3 -> 6
2             skip the 6 after 2             2 -> 3 -> 6
3             skip the tail 6                2 -> 3
```

After skipping a node, the pointer stays where it is so it can inspect the new successor.

## Common mistakes

- Advance only when the successor is retained. Moving after a deletion can skip a consecutive match.
- Return the dummy node's successor. The original head may have been the first node deleted.

## Follow-ups

- *Dummy head:* removes the special case where the head itself has the target value.
- *Do not advance after a delete:* the new next node may also match.
