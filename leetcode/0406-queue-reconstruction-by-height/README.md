# 406. Queue Reconstruction by Height

**Commonly asked at:** Amazon, Google

Given a list of people described as `[height, k]`, where `k` is the number of people in front of this person who have a height greater than or equal to theirs, reconstruct the queue so every person's `k` value is satisfied.

**Example 1:**
```
Input: people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]
Output: [[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]
```

**Example 2:**
```
Input: people = [[6,0],[5,0],[4,0],[3,2],[2,2],[1,4]]
Output: [[4,0],[5,0],[2,2],[3,2],[1,4],[6,0]]
```

**Constraints:**
- 1 <= people.length <= 2000
- 0 <= heights[i] <= 10^6
- 0 <= k[i] < people.length

## Approach

The basic greedy solution places taller people first and inserts each person into a growing list. The Fenwick-tree solution fills a fixed-length queue from shortest to tallest. For equal heights, place larger `k` first.

Every unfilled seat before a person will eventually hold someone at least as tall. People of the same height already placed have larger `k` and sit after the current insertion. So place the current person in the `(k + 1)`th unfilled seat.

A Fenwick tree stores counts of free seats. Start with one at every seat, use the tree to find a seat by its rank, and subtract one at the chosen seat. This takes logarithmic time per placement without shifting any rows.

**Time complexity:** O(n log n).
**Space complexity:** O(n) for the sorted references and Fenwick tree, excluding the output.

## Walkthrough

For `[[6,1],[5,0],[6,0],[5,2]]`, place `[5,2]` in the third free seat, index 2. Then place `[5,0]` in the first free seat, index 0. The remaining free seats are 1 and 3. Place `[6,1]` at 3 and `[6,0]` at 1. The result is `[[5,0],[6,0],[5,2],[6,1]]`.

## Common mistakes

- In the shortest-first version, place equal heights in descending order of `k`.
- Select the `(k + 1)`th free seat. The value `k` counts qualifying people ahead of the selected seat.

## Follow-ups

- *Sort by height descending, then by count ascending,* and insert each person at index `k`. Shorter people inserted later never disturb the count for taller ones.
