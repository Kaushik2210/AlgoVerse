# 673. Number of Longest Increasing Subsequence

**Commonly asked at:** Google, Amazon

Given an integer array `nums`, return the number of distinct longest strictly increasing subsequences.

**Example 1:**
```
Input: nums = [1,3,5,4,7]
Output: 2
Explanation: The two longest increasing subsequences are [1,3,4,7] and [1,3,5,7], both length 4.
```

**Example 2:**
```
Input: nums = [2,2,2,2,2]
Output: 5
Explanation: The longest increasing subsequence has length 1, and there are 5 ways to pick one element.
```

**Constraints:**
- 1 <= nums.length <= 2000
- -10^6 <= nums[i] <= 10^6

## Approach

This builds directly on the classic O(n^2) longest increasing subsequence DP, just tracking one more piece of information per element.

For each index `i`, keep two arrays:
- `length[i]`: the length of the longest increasing subsequence that *ends* at index `i`.
- `count[i]`: how many distinct longest-increasing-subsequences-ending-at-`i` achieve that length.

Both start at `length[i] = 1` and `count[i] = 1` (the subsequence containing just `nums[i]` by itself).

For each `i`, look back at every earlier index `j < i` with `nums[j] < nums[i]` — `i` can extend any increasing subsequence ending at `j`:
- If `length[j] + 1 > length[i]`, this `j` gives a strictly longer subsequence than anything found so far for `i`. Reset: `length[i] = length[j] + 1` and `count[i] = count[j]` (start counting fresh from however many ways reached `j`).
- If `length[j] + 1 == length[i]`, this `j` gives an equally-long way to reach length `length[i]`, so add its count: `count[i] += count[j]`.
- If `length[j] + 1 < length[i]`, this `j` doesn't help extend the best subsequence ending at `i`, ignore it.

After filling both arrays, find `maxLen = max(length)`, then sum `count[i]` for every `i` where `length[i] == maxLen` — those are all the ways to build a subsequence of the overall maximum length.

A Fenwick tree computes the same states by value rank. Compress the distinct values into sorted ranks 1 through U. A Fenwick tree stores the best pair `(length, count)` for each of its rank ranges. When combining pairs, keep the longer length or add the counts if the lengths tie.

Scan the input from left to right. For an element of rank `r`, query the prefix through `r - 1` so equal values cannot extend one another. Add one to the resulting length. If there was no predecessor, start a subsequence with count one. Merge the resulting pair into the tree at rank `r`. At the end, query through rank U to count all subsequences with the maximum length.

Java and C++ cap counts at the signed 32-bit maximum after adding in a wider type. A shorter subsequence can have more endings than the final answer. Counting only uses nonnegative addition, so a capped count cannot contribute to a smaller final result.

**Time complexity:** O(n log n) including rank compression. The Fenwick updates and queries take O(log(U + 1)) per element for U distinct values.

**Space complexity:** O(n) worst case for rank compression and the Fenwick tree.

## Walkthrough

Take `nums = [1,3,2,4,4]`. The DP stores the best length ending at each index and the number of ways to achieve that length.

```text
index    value    best length    ways
0        1        1              1
1        3        2              1
2        2        2              1
3        4        3              2
4        4        3              2
```

Each 4 can extend `[1,3]` or `[1,2]`. The 4 at index 3 cannot extend to the equal 4 at index 4. Both ending indices reach the global best length, so the answer is `2 + 2 = 4`.

## Common mistakes

- Replace the count when a strictly longer candidate appears. Add counts only when the candidate ties the current best length.
- Query ranks strictly below the current value. Equal ending values can represent distinct index choices, so accumulate their counts when the lengths match.

## Follow-ups

- *Two arrays:* the LIS length ending at each index and the number of ways to reach it.
- *Update rule:* if a longer chain is found, replace the count. If an equal length is found, add to the count.
