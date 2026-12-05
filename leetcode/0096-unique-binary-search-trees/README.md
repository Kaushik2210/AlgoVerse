# 96. Unique Binary Search Trees

**Commonly asked at:** Amazon

Given an integer `n`, return the number of structurally unique binary search trees that store values `1` through `n`.

**Example 1:**
```
Input: n = 3
Output: 5
```

**Example 2:**
```
Input: n = 1
Output: 1
```

**Constraints:**
- 1 <= n <= 19

## Approach

Start by thinking about what happens if you pick some value `k` to be the root. Everything smaller than `k` has to end up in the left subtree, and everything bigger has to end up in the right subtree — that's the BST property. So if `k` is the root, the left subtree is built from `k - 1` values and the right subtree from `n - k` values, and the number of distinct trees you can build for that choice of root is just (ways to arrange the left) times (ways to arrange the right), since the two subtrees are picked completely independently of each other.

Crucially, the actual values used don't matter, only how many of them there are — the count of unique BST shapes for any `k` consecutive integers only depends on `k`. That means this reduces to a clean 1D recurrence: let `dp[i]` be the number of unique BSTs you can build from `i` distinct values. Then for `dp[n]`, try every possible root position `i` from `0` to `n - 1` (meaning `i` values go left, `n - 1 - i` go right) and sum up `dp[i] * dp[n - 1 - i]` over all of them. `dp[0] = 1` as the base case (an empty tree is one "shape").

Brute-forcing this by actually building trees and counting is exponential and wasteful; the dp table computes it bottom-up in one pass, reusing smaller subproblems instead of recomputing them. This is the Catalan number recurrence in disguise.

**Time complexity:** O(n^2) — for each of the n table entries, the inner loop tries up to n root positions.

**Space complexity:** O(n) — one dp array of size n + 1.

## Walkthrough

For `n = 4`, start with `dp[0] = 1`. The loop gets `dp[1] = 1` from the empty-left and empty-right product. For two nodes the products are `1 * 1` and `1 * 1`, giving `dp[2] = 2`. For three nodes the products are `1 * 2`, `1 * 1`, and `2 * 1`, giving `dp[3] = 5`.

For four nodes, the loop tries left sizes 0, 1, 2, and 3. The corresponding right sizes are 3, 2, 1, and 0 because the root uses one node. The products are 5, 2, 2, and 5. Their sum is `14`, which the method returns.

## Common mistakes

- Initialize dp[0] to one so a choice with an empty subtree still contributes.
- Subtract one for the root when computing the right subtree size.
- Multiply the independent choices for each pair of subtree sizes and sum those products across root positions.
