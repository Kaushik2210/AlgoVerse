# 654. Maximum Binary Tree

**Commonly asked at:** Google, Meta, Microsoft, Bloomberg

Given an integer array `nums` with distinct values, build a "maximum binary tree" recursively: the root is the maximum value in `nums`, its left subtree is built the same way from the elements to the left of that maximum, and its right subtree is built the same way from the elements to the right of it. Return the root.

**Example 1:**
```
Input: nums = [3,2,1,6,0,5]
Output: [6,3,5,null,2,0,null,null,1]
Explanation: 6 is the max, so it's the root. Left of 6 is [3,2,1], right of 6 is [0,5]; each side recurses the same way.
```

**Example 2:**
```
Input: nums = [3,2,1]
Output: [3,null,2,null,1]
```

**Constraints:**
- `1 <= nums.length <= 1000`
- `0 <= nums[i] <= 1000`
- All values in `nums` are distinct

## Approach

Python scans the array from left to right and keeps a stack of nodes with decreasing values. The stack represents the rightmost path in the tree built so far.

For each new node, pop all smaller nodes from the stack. The last popped node roots the entire displaced subtree, so attach it as the new node's left child. If a larger node remains at the top, attach the new node as its right child. Push the new node. After the scan, the bottom of the stack holds the root.

**Python time complexity:** O(n), because each node is pushed once and popped at most once.

**Python space complexity:** O(n) in the worst case for the stack, plus O(n) for the result tree.

Java and C++ recursively scan each index range for its maximum and then build the two subtrees. A sorted array gives those variants O(n²) time and O(n) call-stack space.

## Walkthrough

`[3,2,1,6,0,5]`

```
root 6      left [3,2,1]    right [0,5]
left        root 3, then 2, then 1 down the right
right       root 5 with left child 0
```

## Common mistakes

- Attach the last popped node as the left child. Its subtree already contains the nodes popped before it.
- Take the root from the bottom of the stack.

## Follow-ups

- *O(n) build:* keep a decreasing stack. Pop smaller values and attach the last one popped as the new node's left child, then make the new node the right child of the stack top.
