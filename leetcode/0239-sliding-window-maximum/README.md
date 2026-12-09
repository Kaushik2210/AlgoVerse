# 239. Sliding Window Maximum

**Commonly asked at:** Amazon, Google, Uber

You're given an array `nums` and a window size `k`. A window of size `k` slides from the very left of the array to the very right, one position at a time — you can only see the `k` numbers currently inside it. Return the maximum value in the window at each position it stops.

**Example 1:**
```
Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [3,3,5,5,6,7]
Explanation:
Window position                Max
---------------               -----
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
 1  3  -1  -3  5 [3  6  7]      7
```

**Example 2:**
```
Input: nums = [1], k = 1
Output: [1]
```

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4
- 1 <= k <= nums.length

## Approach

Keep a deque of candidate indices in increasing index order and strictly decreasing value order. Before adding the newest index, remove an expired index from the front. Then pop any indices from the back whose values are at most the new value. A newer equal value gives the same answer and stays in the window longer, so its older copy can be discarded too.

After adding the new index, the front holds the window maximum. Append an answer only after the first full window.

**Time complexity:** O(n), with at most one insertion and removal per index.
**Space complexity:** O(k) for the deque, excluding the output. A window of equal values needs only one candidate.

## Walkthrough

`nums = [1,3,-1,-3,5,3,6,7]`, `k = 3` (deque shown as values)

```
read   deque          output
1      [1]
3      [3]
-1     [3, -1]        3
-3     [3, -1, -3]    3
5      [5]            5
3      [5, 3]         5
6      [6]            6
7      [7]            7
```

## Common mistakes

- Store indices, not values, or you cannot tell when the front has left the window.
- Expire indices at the front before reading the current maximum. Remove dominated values from the back when adding a new index.

## Follow-ups

- *Use a heap instead.* A max-heap with lazy deletion works in O(n log n) and is easier to adapt to "k-th largest" variants.
