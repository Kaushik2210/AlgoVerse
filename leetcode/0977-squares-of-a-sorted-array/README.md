# 977. Squares of a Sorted Array

**Commonly asked at:** Amazon

You're given an integer array `nums` sorted in non-decreasing order. Return an array of the squares of each number, also sorted in non-decreasing order.

**Example 1:**
```
Input: nums = [-4,-1,0,3,10]
Output: [0,1,9,16,100]
```

**Example 2:**
```
Input: nums = [-7,-3,2,3,11]
Output: [4,9,9,49,121]
```

**Constraints:**
- 1 <= nums.length <= 10^4
- nums is sorted in non-decreasing order

## Approach

Squaring every element and sorting the result works, but that's O(n log n) when the input's sortedness should be exploitable.

The catch is that the original array's negative numbers can produce large squares too, so the biggest squares always come from one of the two ends of the array — never from the middle. Negative numbers shrink toward zero as they approach the middle from the left, and positive numbers grow from zero going right, so the largest magnitude value (positive or negative) always sits at one of the two extremes.

That means a two-pointer sweep from both ends, building the result from the back, does the job in one pass: compare `nums[left]^2` and `nums[right]^2`, place the bigger one at the current back slot of the result array, and move that pointer inward. Repeat until the pointers cross. Since you're always placing the current largest remaining square, the result comes out sorted for free.

**Time complexity:** O(n) — a single pass with two pointers closing in from both ends.

**Space complexity:** O(n) for the output array (required either way since the problem asks for a new sorted array); O(1) extra beyond that.

## Walkthrough

For `nums = [-6, -2, 0, 2, 5]`, compare the squares at the two ends and fill the result from index `4` down to `0`. The first comparison puts `36` at index `4` and advances the left pointer. Next, `25` goes at index `3` and the right pointer moves to `2`. The squares of `-2` and `2` tie, so take the right square for index `2`, then the left square for index `1`. The final square comes from `0`. The output is `[0, 4, 4, 25, 36]`.

## Common mistakes

- Compare squares or absolute values. Comparing the original endpoint values can miss the larger square from a negative endpoint.
- Move just one pointer on a tie so both occurrences are written. Keep the loop running when the pointers meet.

## Follow-ups

- *Two pointers:* the largest square is at one of the two ends, so fill the output from the back.
- *O(n)* instead of sorting the squares.
