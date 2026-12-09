# 797. All Paths From Source to Target

**Commonly asked at:** Amazon, Google

You're given a directed acyclic graph (DAG) of `n` nodes labeled `0` to `n - 1`, given as `graph` where `graph[i]` is the list of nodes reachable directly from node `i`. Return every possible path from node `0` to node `n - 1`, in any order.

**Example 1:**
```
Input: graph = [[1,2],[3],[3],[]]
Output: [[0,1,3],[0,2,3]]
Explanation: There are two paths: 0 -> 1 -> 3 and 0 -> 2 -> 3.
```

**Example 2:**
```
Input: graph = [[4,3,1],[3,2,4],[3],[4],[]]
Output: [[0,4],[0,3,4],[0,1,3,4],[0,1,2,3,4],[0,1,4]]
```

**Constraints:**
- n == graph.length
- 2 <= n <= 15
- 0 <= graph[i][j] < n
- graph[i] does not contain i (no self-loops)
- The input graph is guaranteed to be a DAG

## Approach

Because it's guaranteed acyclic, this is a straightforward exhaustive path search — no cycle detection or visited-set bookkeeping needed, since a DAG can never loop back and strand the search.

Do a DFS from node `0`, carrying the current path along as it grows. At each node, try every outgoing edge: append the neighbor to the path, recurse into it, then pop it back off when that branch is done (classic backtracking) so the next neighbor starts from a clean path. Whenever the DFS lands on node `n - 1`, the current path is a complete valid route, so make a copy of it and add it to the results.

The Python version caches a separate question: can this node reach the target? A node qualifies if it is the target or any of its neighbors qualifies. Acyclic edges let this recursion terminate. Reuse that yes/no answer across prefixes and backtrack only through neighbors that can reach the target.

**Time complexity:** O(V + E) for memoized reachability, plus path enumeration. Each output path costs O(V) to copy. Enumeration also scans the outgoing edges at each visited prefix, giving a conservative bound of O(V + E + V^2 * P) for P output paths.

**Space complexity:** O(V) auxiliary space for the reachability cache, current path, and recursion stack.

## Walkthrough

For `graph = [[1,2],[3],[3],[4],[]]`, the searches through 1 and 2 meet again at node 3.

```text
choose 1    [0,1,3,4]    save a copy
backtrack   [0]
choose 2    [0,2,3,4]    save a copy
```

Both paths are valid. Node 3 must be explored from both prefixes because the problem asks for every path through the directed acyclic graph.

On `[[1,2],[3],[4],[],[]]`, branch `0 -> 1 -> 3` cannot reach target 4. The reachability check skips it. The only result is `[0,2,4]`.

## Common mistakes

- Avoid a global visited set for this DAG. A node visited on one completed path can appear on a later path.
- Save a copy of the current path at the target. Backtracking mutates the working list after the result is recorded.

## Follow-ups

- *The graph is acyclic,* so depth-first backtracking needs no visited set.
- *Copy the path only* when reaching the target.
