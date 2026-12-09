# 912. Sort an Array

**Commonly asked at:** Amazon

Given an array of integers `nums`, sort it in ascending order. This one is literally "implement a sorting algorithm," so the point is to build an O(n log n) comparison sort from scratch rather than call a language built-in.

**Example 1:**
```
Input: nums = [5,2,3,1]
Output: [1,2,3,5]
```

**Example 2:**
```
Input: nums = [5,1,1,2,0,0]
Output: [0,0,1,1,2,5]
```

**Constraints:**
- 1 <= nums.length <= 5 * 10^4
- -5 * 10^4 <= nums[i] <= 5 * 10^4

## Approach

Simple quadratic sorts (insertion sort, selection sort, bubble sort) are O(n^2) and won't pass at n = 5*10^4. Two classic O(n log n) approaches are implemented here to show both ends of the divide-and-conquer sorting spectrum.

**Merge sort** splits the array in half recursively until each piece is a single element (trivially sorted), then merges pairs of already-sorted halves back together: walk two pointers, one into each half, always taking the smaller of the two current elements and advancing that pointer, until one half is exhausted, then append the rest of the other half. Because merging two sorted runs of total length k takes O(k), and there are O(log n) levels of splitting, the whole thing is O(n log n) — and it's stable and has a *worst-case* guarantee of O(n log n), since the split point is always the midpoint regardless of the data.

**Quicksort** in Python picks a random pivot and partitions the active range into three groups in one pass. Values less than the pivot go to the left, values equal to it stay in the middle, and greater values go to the right. The middle group is complete after partitioning. Recurse on the smaller outer partition and use a loop for the larger outer partition, which bounds the call stack even when the split is uneven.

The main `Solution.sortArray` uses merge sort. Python starts with one-element runs and merges adjacent runs into a reusable buffer, swapping the source and destination after each pass. The optional `QuickSortSolution` in Java and C++ uses a randomized two-way partition with two recursive calls. Its partition puts equal values together on one side, so all-equal inputs still take quadratic time and linear call stack space in those variants.

**Python time complexity:** O(n log n) worst case for merge sort. Optional quicksort takes O(n log n) expected time, O(n²) worst-case time with consistently unbalanced pivots, and O(n) time on all-equal input.

**Python space complexity:** O(n) peak auxiliary space for merge sort. Quicksort partitions an O(n) copy of the input in place and uses O(log n) call stack space in the worst case.

## Walkthrough

Use `nums = [3, -2, 3, 0, -1]`.

1. Merge adjacent singletons to get `[-2,3]`, `[0,3]`, and the unpaired run `[-1]`.
2. Merge the first two runs to get `[-2,0,3,3]`. Copy the remaining run.
3. Merge those two runs to return `[-2,-1,0,3,3]`. In a tie, the left run wins, preserving the order of the two 3s.

## Common mistakes

- Append the unused tail when one side of a merge is exhausted. Every duplicate still needs an output position.
- For a stable merge, take from the left run when keys tie. The left copy occurred earlier in the input.

## Follow-ups

- *Merge sort or heap sort* give worst-case O(n log n). Quicksort needs a random pivot to avoid worst cases on sorted input.
- *Counting sort* works when the value range is small.
