# 277. Find the Celebrity

**Commonly asked at:** Google, Meta

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

Suppose you're at a party with `n` people, labeled 0 to `n-1`. There might be a celebrity among them, defined by two properties: the celebrity is known by everyone else, and the celebrity knows nobody else. You're given a helper API `knows(a, b)` that returns whether `a` knows `b`. Find the celebrity's label using the fewest possible calls to `knows`, or return -1 if there's no celebrity.

**Example 1:**
```
Input: graph (as an adjacency matrix, graph[i][j] = 1 means i knows j) = [[1,1,0],[0,1,0],[1,1,1]]
Output: 1
Explanation: Person 1 is known by 0 and 2 (and trivially "knows" themselves, which doesn't count), and person 1 knows nobody else.
```

**Example 2:**
```
Input: graph = [[1,0,1],[1,1,0],[0,1,1]]
Output: -1
Explanation: No celebrity exists.
```

**Constraints:**
- 2 <= n <= 100
- 0 <= graph[i][j] <= 1
- graph[i][i] == 1

## Approach

The brute force checking every pair would take O(n^2) calls to `knows`. The key insight for doing it in O(n) is that for any two people `a` and `b`, at most one of them can be the celebrity — if `a` knows `b`, then `a` isn't the celebrity (celebrities know nobody), and if `a` doesn't know `b`, then `b` isn't the celebrity (celebrities are known by everybody). Either way, one call to `knows(a, b)` eliminates exactly one candidate.

So do it in two passes:
1. **Elimination pass:** start with candidate = 0. For each other person `i` from 1 to `n-1`, call `knows(candidate, i)`. If true, `candidate` knows someone, so it can't be the celebrity — update `candidate = i`. If false, `i` isn't known by everyone (specifically not by `candidate`), so `i` can't be the celebrity — `candidate` stays. After this single pass, at most one person remains who could possibly be the celebrity.
2. **Verification pass:** confirm both directions for the candidate, reusing answers from elimination. Everyone after the final candidate was checked by that candidate and found unknown. Also, the person replaced when the final candidate took over is already known to recognize them. Check all remaining directions before returning the candidate.

The judge provides `knows(a, b)`. The submission calls that function directly.

**Time complexity:** O(n) calls to `knows`.
**Space complexity:** O(1) beyond the candidate and its known incoming witness.

## Walkthrough

Use `[[1,0,1,0],[0,1,1,0],[0,0,1,0],[1,0,1,1]]` as the adjacency matrix. Elimination checks `0 -> 1`, `0 -> 2`, and `2 -> 3`. It ends at candidate 2. It has already established that 0 knows 2 and 2 does not know 3.

Verify that 2 knows neither 0 nor 1, and that both 1 and 3 know 2. The result is 2 after seven calls in total.

## Common mistakes

- The elimination pass leaves a possibility. Verify all directions that the pass did not already establish.
- Skip the candidate's own label.
- Leave the judge-provided API in scope when pasting the solution.

## Follow-ups

- *Candidate pass:* if A knows B, A cannot be the celebrity, otherwise B cannot be. That narrows to one candidate in n - 1 calls.
- *Verify the candidate,* since the elimination pass does not prove the candidate is known by all.
