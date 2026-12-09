# 147. Insertion Sort List

**Commonly asked at:** Microsoft, Bloomberg

Given the head of a singly linked list, sort it using **insertion sort**, and return the sorted list's head.

Insertion sort builds the final sorted list one element at a time: it repeatedly takes the next unsorted element and inserts it into its correct position among the elements already sorted.

**Example 1:**
```
Input: head = [4,2,1,3]
Output: [1,2,3,4]
```

**Example 2:**
```
Input: head = [-1,5,3,4,0]
Output: [-1,0,3,4,5]
```

**Constraints:**
- The number of nodes in the list is in the range [1, 5000]
- -5000 <= Node.val <= 5000

## Approach

Keep a separate sorted list (starting empty, tracked with a dummy head) and repeatedly pull the next node off the front of the original unsorted list, then insert it into the correct spot in the sorted list.

- Save the next unsorted node in `nxt` before changing `cur.next`, then continue with `nxt` after inserting the current node.
- Walk the sorted list from its dummy head to find the first node whose value is greater than the one being inserted (or reach the end) — that's where the new node goes, spliced in between the node before it and that point.
- Because the sorted list is always genuinely sorted going in, this "walk from the front to find the insertion point" is correct every time, even though it means each insertion can take O(k) where k is how many sorted elements come before it.

This mirrors doing insertion sort on an array, just with pointer relinking instead of shifting elements over.

**Time complexity:** O(n^2) worst case — each of the n insertions can require scanning up to n sorted nodes.

**Space complexity:** O(1) extra — nodes are relinked in place, no new nodes are allocated (aside from the dummy head).

## Walkthrough

Use `head = [3, 1, 3, 2]`. Call the two nodes with value `3` A and B in input order. The sorted chain starts empty after `dummy`. The method inserts A first, then inserts `1` in front of A.

When inserting B, the scan moves past both `1` and A because their values are at most `3`. B goes after A. For the last node, the scan stops after `1` because A's value is greater than `2`. The method links the new `2` to A and then links `1` to `2`.

Returning `dummy.next` gives `[1, 2, 3, 3]`, with A still before B.

## Common mistakes

- Save `cur.next` in `nxt` before relinking so the unsorted successor stays reachable.
- Use `<=` in the insertion scan to keep equal-valued nodes in input order.
- Set `cur.next` to the sorted successor before assigning `prev.next = cur` so the rest of the sorted chain stays linked.

## Follow-ups

- *Cost:* insertion sort on a list is O(n^2), though it needs no shifting.
- *Faster:* Sort List uses merge sort for O(n log n) with O(1) extra space when done bottom-up.
