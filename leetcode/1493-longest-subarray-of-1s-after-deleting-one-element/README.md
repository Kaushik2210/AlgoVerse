# 1493. Longest Subarray of 1's After Deleting One Element

**Commonly asked at:** Amazon, Google

Given a binary array `nums`, you must delete exactly one element from it. Return the length of the longest subarray containing only 1s after that deletion.

**Example 1:**
```
Input: nums = [1,1,0,1]
Output: 3
Explanation: Delete the 0 to get [1,1,1], length 3.
```

**Example 2:**
```
Input: nums = [0,1,1,1,0,1,1,0,1]
Output: 5
Explanation: Delete the 0 at index 4 to join the neighboring runs of three and two ones.
```

**Example 3:**
```
Input: nums = [1,1,1]
Output: 2
Explanation: You must delete an element, so the best remaining run is length 2.
```

**Constraints:**
- 1 <= nums.length <= 10^5
- nums[i] is 0 or 1

## Approach

"Delete exactly one element" is a variant of "at most one zero allowed" — find the longest window containing at most one 0, then subtract 1 from the window length, because that one 0 (or, if the window happens to have no 0, an arbitrary element) is the one getting deleted. The mandatory deletion is exactly why it's `right - left` and not `right - left + 1`: one slot from every valid window is reserved for the forced deletion.

This is the same variable-size sliding window as Max Consecutive Ones III with `k` fixed at 1: expand with `right`, track a running zero count, and shrink from the left whenever the count exceeds 1. Because deletion is mandatory even when the window is all 1s, a window with zero zeros still only contributes `right - left` to the answer, correctly accounting for the one element you're forced to remove.

**Time complexity:** O(n) — each index enters and leaves the window at most once.

**Space complexity:** O(1) — a couple of counters.

## Walkthrough

1. Use `nums = [1, 0, 1, 1, 0, 1, 1]`.
2. At right index `3`, the window from index `0` is `[1, 0, 1, 1]`. Its length minus one gives a candidate of `3`.
3. At right index `4`, the window has two zeros. Move `left` past the zero at index `1`, leaving `[1, 1, 0]` at indices `2` through `4`.
4. At right index `6`, the window is `[1, 1, 0, 1, 1]`. Delete the zero at index `4` to obtain four consecutive ones. The result is `4`.

## Common mistakes

- Shrink the window until at most one zero remains before updating the best length.
- Use `right - left` for the candidate length. The required deletion also costs one element in an all-ones window.

## Follow-ups

- *Window with at most one zero:* the answer is the window length minus one, since one element must be deleted.
- *All ones:* you must still delete one element.
