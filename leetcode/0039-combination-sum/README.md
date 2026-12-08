# 39. Combination Sum

**Commonly asked at:** Amazon, Uber, Snapchat

You're given an array of distinct positive integers `candidates` and a `target`. Find every unique combination of numbers from `candidates` that adds up exactly to `target`. You can reuse the same number as many times as you want, and the same combination shouldn't appear twice (order within a combination doesn't matter).

**Example 1:**
```
Input: candidates = [2,3,6,7], target = 7
Output: [[2,2,3],[7]]
```

**Example 2:**
```
Input: candidates = [2,3,5], target = 8
Output: [[2,2,2,2],[2,3,3],[3,5]]
```

**Constraints:**
- 1 <= candidates.length <= 30
- 2 <= candidates[i] <= 40
- All elements of `candidates` are distinct
- 1 <= target <= 40

## Approach

There's no clever shortcut here — this is a "generate every valid combination" problem, so it calls for backtracking. The trick is avoiding duplicate combinations and keeping the search from blowing up unnecessarily.

Build combinations one number at a time, tracking a running sum (or equivalently, how much of the target is still `remaining`). At each step, only consider candidates starting from the current index forward, never looking backward — that's what stops `[2,3]` and `[3,2]` from both being generated as separate paths. Since a number can be reused, when you pick `candidates[i]`, the next recursive call still starts from index `i` (not `i + 1`), so the same number is eligible again.

Python sorts a copy of the candidates. Once a candidate exceeds `remaining`, every later one also exceeds it, so stop before creating an impossible recursive call. When the remaining sum reaches zero, save a copy of the path. Pop each choice before trying the next one.

**Python time complexity:** O(m log m + P + L), where `m` is the candidate count, `P` counts recursive calls, and `L` counts values copied into the output. Each viable loop iteration creates one child call, and each call has at most one failed cutoff check.

**Python auxiliary space:** O(m + target / min(candidates)) for the sorted copy, path, and recursion stack.

## Walkthrough

`candidates = [2,3,6,7]`, `target = 7`

```
2, 2, 2        remaining 1, nothing fits
2, 2, 3        remaining 0 -> record
7              remaining 0 -> record
```

## Common mistakes

- Recurse with `i` to allow reuse. Using `i + 1` forbids it, and restarting at `0` produces permutations of the same set.
- Stop a branch once its sum exceeds the target. The positive candidates can only raise the sum further.

## Follow-ups

- *Each number used once* (LeetCode 40): recurse with `i + 1` and skip duplicates at the same depth.
