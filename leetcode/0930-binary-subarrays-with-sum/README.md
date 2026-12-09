# 930. Binary Subarrays With Sum

**Commonly asked at:** Google, Facebook

Given a binary array `nums` and an integer `goal`, return the number of non-empty contiguous subarrays whose sum equals `goal`.

**Example 1:**
```
Input: nums = [1,0,1,0,1], goal = 2
Output: 4
Explanation: The subarrays are [1,0,1], [1,0,1,0], [0,1,0,1], [1,0,1] (starting at different indices).
```

**Example 2:**
```
Input: nums = [0,0,0,0,0], goal = 0
Output: 15
Explanation: Every one of the 5+4+3+2+1 = 15 subarrays has sum 0.
```

**Example 3:**
```
Input: nums = [0,0,1,0,0], goal = 0
Output: 6
Explanation: The zero-run on the left ([0,0]) contributes 3 subarrays with sum 0, and the zero-run on the right ([0,0]) contributes another 3, for 6 total.
```

**Constraints:**
- 1 <= nums.length <= 3 * 10^4
- nums[i] is 0 or 1
- 0 <= goal <= nums.length

## Approach

For each right endpoint, maintain two windows together. One allows a sum at most the goal. The stricter one requires a sum below the goal. Every start accepted by the wider window and rejected by the stricter one gives the exact goal. Add the difference between their left boundaries.

For goal zero, count subarrays in runs of zeros directly. Each new zero contributes one subarray for every zero in its current run.

**Time complexity:** O(n), since each pointer moves forward only.
**Space complexity:** O(1).

## Walkthrough

For `[0,1,0,1,0]` and goal 1, the five right endpoints contribute `[0,2,2,2,2]`. At index 2, the looser window begins at 0 and the stricter window begins at 2. The starts 0 and 1 both give sum one. The final answer is 8.

## Common mistakes

- The wider window allows equality. The narrower window removes it.
- Count all valid starts ending at an index, including starts that add leading zeros.
- For goal zero, only consecutive zeros contribute.

## Follow-ups

- *Prefix counts:* for each prefix, add how many earlier prefixes equal `prefix - goal`.
- *At-most version:* `atMost(goal) - atMost(goal - 1)`. A window works because values are 0 or 1.
