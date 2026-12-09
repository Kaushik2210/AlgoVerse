# 935. Knight Dialer

**Commonly asked at:** Google, Facebook

The chess knight has a unique movement, it may move two squares vertically and one square horizontally, or two squares horizontally and one square vertically (with both forming the shape of an L). The possible movements of chess knight are shown in this diagram.

A chess knight can move as indicated in the chess diagram below. We have a chess knight and a phone pad as shown below, the knight can only stand on a numeric cell (i.e. blue cell).

```
1 2 3
4 5 6
7 8 9
  0
```

Given an integer `n`, return how many distinct phone numbers of length `n` we can dial. You are allowed to place the knight on any numeric cell initially and then you should perform `n - 1` jumps to dial a number of length `n`. All jumps should be valid knight jumps. As the answer may be very large, return the answer modulo `10^9 + 7`.

**Example 1:**
```
Input: n = 1
Output: 10
Explanation: We need to dial a number of length 1, so placing the knight over any numeric cell of the 10 cells is sufficient.
```

**Example 2:**
```
Input: n = 2
Output: 20
Explanation: All the valid number we can dial are [04, 06, 16, 18, 27, 29, 34, 38, 40, 43, 49, 60, 61, 67, 81, 83, 89, 92, 94, 98]
```

**Constraints:**
- 1 <= n <= 5000

## Approach

Build the knight's move graph for the phone pad by hand once: from each digit, list the digits a single valid knight jump can reach. The center digit `5` has no valid knight moves at all.

From there this is a straightforward DP over sequence length: `counts[d]` holds the number of length-`k` dial sequences that currently end on digit `d`. Starting at length 1, every digit has exactly one sequence ending on it (itself), so `counts = [1] * 10`.

For each additional digit needed (`n - 1` more steps), build a new counts array: for every digit `d` and every digit `nxt` reachable from `d` by a knight move, add `counts[d]` to `new_counts[nxt]` — every sequence that used to end on `d` can be extended by jumping to `nxt`, producing a distinct sequence ending on `nxt`.

After `n - 1` rounds, the total number of valid dial sequences of length `n` is the sum across all ten digits of how many sequences end there, taken modulo `10^9 + 7`.

Python uses keypad symmetry to keep four per-digit counts: corners `{1,3,7,9}`, vertical middle digits `{2,8}`, horizontal middle digits `{4,6}`, and `0`. Each digit within a group has the same number of moves to every other group. The knight graph is undirected, so the same counts describe moves arriving from those groups.

A corner receives one vertical and one horizontal contribution. A vertical digit receives two corner contributions. A horizontal digit receives two corner contributions and one from zero. Zero receives both horizontal contributions. Apply all four updates together using the previous counts. Finish by multiplying each count by its group size. Handle length one separately so digit 5 is counted.

**Time complexity:** O(n) with four constant-size updates per round.
**Space complexity:** O(1) for the four counters.

## Walkthrough

For length 2, start with one sequence per digit. The move to 0 can come from either 4 or 6, so two length-two sequences end at 0.

```text
last digit    0  1  2  3  4  5  6  7  8  9
length 1      1  1  1  1  1  1  1  1  1  1
length 2      2  2  2  2  3  0  3  2  2  2
```

The second row sums to 20. Digit 5 contributes a one-digit number but has no legal knight move, so no length-two sequence ends there.

## Common mistakes

- Use `n - 1` moves to produce `n` digits. The starting position already counts as a digit.
- Replace all four counts simultaneously so each transition uses the previous length. Multiply per-digit counts by group sizes only when forming the result.

## Follow-ups

- *State:* the number of sequences of length `i` ending at each digit. A digit's count is the sum of its knight neighbours' counts.
- *Take the modulus* at each step.
