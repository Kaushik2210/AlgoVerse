# 2130. Maximum Twin Sum of a Linked List

**Commonly asked at:** Amazon, Google, Meta, Microsoft, Bloomberg

You're given the head of a linked list with an even number of nodes `n`. For `0 <= i < n / 2`, the `i`th node and the `(n - 1 - i)`th node are twins. Define the twin sum as the sum of a node's value and its twin's value. Return the maximum twin sum over all pairs.

**Example 1:**
```
Input: head = [5,4,2,1]
Output: 6
Explanation: Twin pairs are (5,1) and (4,2), so sums are 6 and 6. Max is 6.
```

**Example 2:**
```
Input: head = [4,2,2,3]
Output: 7
Explanation: Twin pairs are (4,3) and (2,2), sums 7 and 4. Max is 7.
```

**Constraints:**
- The number of nodes is an even number in the range [2, 10^5]
- 1 <= Node.val <= 10^5

## Approach

The easy version is to copy every value into an array first, then just add `arr[i] + arr[n-1-i]` for each `i` up to the middle — O(n) time, but O(n) extra space for the array. The list only has forward pointers, so pairing a node with its mirror from the other end normally requires either that array or recursion depth O(n).

To do it in O(1) extra space, restructure the list itself. First, find the middle node with the classic slow/fast pointer technique (fast moves two steps for every one of slow's, so when fast reaches the end, slow is at the midpoint). Then reverse the second half of the list in place, starting from that midpoint — this is exactly the same in-place reversal as problem 206, just applied to a sublist. Twins are now the same distance from the heads of their respective halves. Walk both halves forward together, adding corresponding values and tracking the max as you go.

Python saves the head of the reversed half and reverses it again after computing the maximum. The first half still points to the original midpoint, so reversing back restores every original link. The Java and C++ variants leave the second half reversed.

**Time complexity:** O(n) — finding the middle, reversing and restoring the second half, and pairing values each take linear time.

**Space complexity:** O(1) — the reversal is done in place with just a few pointers, no extra data structure.

## Walkthrough

`4, 2, 2, 3`

```
first half     4, 2
reversed back  3, 2
twin sums      7, 4     -> 7
```

## Common mistakes

- The method relies on an even length, which the problem guarantees.
- In Python, keep the reversed head separate from the pairing pointer so you can restore the links after the scan.

## Follow-ups

- *Avoid temporary link changes:* copy the values to an array, using O(n) space.
