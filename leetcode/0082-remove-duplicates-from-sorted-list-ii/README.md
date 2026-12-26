# 82. Remove Duplicates from Sorted List II

Given the head of a sorted linked list, remove every value that occurs more than once and return the remaining list.

For `[1,2,3,3,4,4,5]`, return `[1,2,5]`. For `[1,1,1,2,3]`, return `[2,3]`.

## Approach

Add a dummy node before the head and keep a pointer to the last retained node. From its successor, scan to the end of the current run of equal values. If the run contains one node, keep it and advance the retained pointer. Otherwise, link around the entire run and leave the retained pointer in place.

The dummy handles a repeated run at the head. The supplied list's links are changed. LeetCode supplies the `ListNode` type used by the solutions.

**Time complexity:** O(n), because each node is scanned at most once.

**Auxiliary space:** O(1).

## Walkthrough

For `[1,2,3,3,4,4,5]`, retain 1 and 2. The run of 3s has two nodes, so link 2 to the first 4. The 4s also form a repeated run, so link 2 to 5. The final node is unique, giving `[1,2,5]`.

## Common mistakes

- Remove the whole repeated run, including its first node.
- Keep the previous pointer fixed after deleting a run so consecutive repeated runs are handled.
- Use a dummy node so repeated values at the beginning can be removed.
