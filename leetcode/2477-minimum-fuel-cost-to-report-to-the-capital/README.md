# 2477. Minimum Fuel Cost to Report to the Capital

**Commonly asked at:** Amazon, Google, Meta, Microsoft, Uber

There are `n` cities connected by `n-1` roads forming a tree rooted at the capital, city `0`. Every city other than the capital has exactly one representative who needs to travel to the capital. Each car holds `seats` representatives, and traveling along one road costs 1 liter of fuel per car making that trip (a car can carry fewer than `seats` people, but still costs a full liter). Cars can merge and split freely along the way. Return the minimum total liters of fuel needed to get every representative to the capital.

**Example 1:**
```
Input: roads = [[0,1],[0,2],[0,3]], seats = 5
Output: 3
Explanation: each of the 3 representatives from cities 1, 2, 3 needs their own single trip straight to the capital (they can't combine since none of their roads overlap), costing 1 liter each: 3 total.
```

**Example 2:**
```
Input: roads = [[3,1],[3,2],[1,0],[0,4],[0,5],[4,6]], seats = 2
Output: 7
```

**Constraints:**
- 1 <= n <= 10^5
- roads.length == n - 1
- roads[i].length == 2
- 0 <= ai, bi < n
- roads represent a valid tree

## Approach

Every representative's path to the capital is forced — a tree has exactly one path between any node and the root — so the real question is just how many representatives pass through each edge, and how many carloads that takes.

For an edge connecting a node `u` to its parent, every representative living in `u`'s subtree (including `u` itself) must cross that edge exactly once on their way up. So the number of "passengers" on that edge is simply the size of `u`'s subtree, and the fuel cost for that one edge is `ceil(subtree_size(u) / seats)` — that many carloads are needed to move everyone across, even if the last carload isn't full. Summing this over every edge in the tree gives the total fuel.

Python processes the tree from the outside in. Every non-capital leaf has one remaining road, which points toward the capital. Move the leaf's accumulated passengers across that road and remove the leaf. When its neighbor becomes a leaf, its total includes everyone from the branches already removed. Keep the capital out of the leaf stack because its passengers have arrived.

Store each city's remaining degree and the XOR of its remaining neighbors. Removing a city cancels its ID from its neighbor's XOR because `x ^ x = 0`. The degree check guarantees that the XOR identifies a single neighbor when a leaf is ready. A value of zero can represent the capital.

**Time complexity:** O(n), with one visit per road when building the counts and one removal per non-capital city.

**Space complexity:** O(n) for the degree, XOR, passenger, and leaf arrays.

## Walkthrough

`roads = [[3,1],[3,2],[1,0],[0,4],[0,5],[4,6]]`, `seats = 2`

```
edge from city   2  3  1  6  4  5
people crossing  1  2  3  1  2  1
cars needed      1  1  2  1  1  1     total 7
```

## Common mistakes

- Round up per road: three people with two seats need two cars.
- The capital has no parent edge.
- Only read the XOR as a city ID at degree one. City zero is a valid neighbor.
- Recursion can overflow on a long chain, which is why this solution is iterative.

## Follow-ups

- *Roads with different lengths:* multiply each road's car count by its length.
