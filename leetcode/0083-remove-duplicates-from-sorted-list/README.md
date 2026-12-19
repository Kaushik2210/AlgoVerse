# 83. Remove Duplicates from Sorted List

Given the head of a sorted linked list, remove repeated values so each value appears once. Return the head of the resulting list.

For `[1,1,2]`, return `[1,2]`. For `[1,1,2,3,3]`, return `[1,2,3]`.

## Approach

Walk the list with a current pointer. If the next node has the same value, bypass it and keep the current pointer in place. This handles runs with more than two copies. Otherwise advance to the next distinct value. The sorted order ensures all copies of a value are adjacent.

The operation changes links in the supplied list. The judge supplies the `ListNode` type used by each solution.

**Time complexity:** O(n), since each step advances or removes a node from the traversal.

**Auxiliary space:** O(1).

## Walkthrough

Starting with `[1,1,1,2]`, compare the first two nodes and bypass the second. The first node still matches its new successor, so bypass that node too. The next value is 2, so advance. Return `[1,2]`.

## Common mistakes

- Keep the current pointer in place after bypassing a duplicate so longer runs are fully removed.
- Handle an empty list and a single-node list without accessing a missing successor.
- This problem retains one copy of each value. Removing every value that repeats is a different task.
