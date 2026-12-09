# 23. Merge k Sorted Lists

**Commonly asked at:** Amazon, Google, Meta, Microsoft

You're given an array of `k` linked lists, each already sorted in ascending order. Merge all of them into one sorted linked list and return its head.

**Example 1:**
```
Input: lists = [[1,4,5],[1,3,4],[2,6]]
Output: [1,1,2,3,4,4,5,6]
```

**Example 2:**
```
Input: lists = []
Output: []
```

**Example 3:**
```
Input: lists = [[]]
Output: []
```

**Constraints:**
- k == lists.length
- 0 <= k <= 10^4
- 0 <= lists[i].length <= 500
- -10^4 <= lists[i][j] <= 10^4
- lists[i] is sorted in ascending order
- The sum of lists[i].length will not exceed 10^4

## Approach

The brute-force option is to dump every node's value into one big array, sort it, and rebuild a list — O(N log N) where N is the total node count, plus it throws away the fact that each individual list is already sorted.

Keep the current head of each nonempty list in a min-heap. The smallest head is the next node in the merged list. In Python, build entries for all heads and heapify once. After attaching the minimum node, replace its heap entry with its successor from the same list, or pop the entry if that list is exhausted.

Once only one list remains, its entire suffix is already sorted and can be linked to the output directly.

**Time complexity:** O(k + N log(k + 1)) worst case, with k input lists and N nodes. Heap work stops when only one list remains.
**Space complexity:** O(k) for the heap. The output reuses input nodes.

## Walkthrough

`[[1,4,5],[1,3,4],[2,6]]` (heap shown as values)

```
heap {1,1,2}   pop 1, push 4
heap {1,2,4}   pop 1, push 3
heap {2,3,4}   pop 2, push 6
heap {3,4,6}   pop 3, push 4   ... and so on
```

## Common mistakes

- In Python, equal values would force a comparison between nodes and raise `TypeError`. The source list index breaks ties without comparing node objects.
- Skip empty lists when seeding the heap.

## Follow-ups

- *No heap.* Merge pairs of lists in rounds for the same O(N log k) time with O(1) extra space.
