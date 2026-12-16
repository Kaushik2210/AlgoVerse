# 877. Stone Game

**Commonly asked at:** Amazon, Google

Alice and Bob play a game with piles of stones arranged in a row, given as an array `piles` (with an even total number of piles). Taking turns, starting with Alice, each player takes the entire pile from either the very beginning or the very end of the remaining row, adding its stones to their score. Both players play optimally to maximize their own score. Return `true` if Alice wins (strictly more stones than Bob), `false` otherwise.

**Example 1:**
```
Input: piles = [5,3,4,5]
Output: true
Explanation: Alice can take the first 5 and then take 4 regardless of Bob's choice. Alice wins 9 to 8.
```

**Example 2:**
```
Input: piles = [3,7,2,3]
Output: true
```

**Constraints:**
- 2 <= piles.length <= 500
- piles.length is even
- sum(piles[i]) is odd

## Approach

The constant-time solution uses a property specific to the input guarantees. At the start of each of Alice's turns, an even number of piles remains, so the left and right ends have opposite original index parity. Alice can take the end of her chosen parity. On Bob's turn the ends have the other parity, so he cannot take a pile she reserved. Alice chooses the parity with the larger sum. The odd total guarantees a strict winner, so the solution can return true in O(1) time and O(1) auxiliary space without computing either sum.

### General interval DP

Tracking each player's absolute score separately gets messy fast, because whether a move is "good" depends on the opponent's best response, and that response depends on the game state left behind — a classic minimax structure. The clean simplification is to track *score differential* instead of absolute scores: define `dp[i][j]` as the best possible (my score - opponent's score) that the player currently *choosing* can achieve from the subarray `piles[i..j]`, playing optimally against an opponent who's also optimal.

At state `(i, j)`, the current player picks either the left pile `piles[i]` or the right pile `piles[j]`. Whichever one they pick, they gain that many stones, but then it becomes the opponent's turn on the remaining subarray, and whatever differential the opponent achieves from there works *against* the current player (it's the opponent's score minus the current player's score for the rest of the game), so it gets subtracted: `dp[i][j] = max(piles[i] - dp[i+1][j], piles[j] - dp[i][j-1])`. This differential framing means every recursive call is from the perspective of "whoever moves next," so the same recurrence and the same dp table work no matter whose actual turn it is.

Base case: a single pile trivially gives its own value as the differential (`dp[i][i] = piles[i]`), since there's no opponent response left. Fill by increasing interval length; the final answer is whether `dp[0][n-1] > 0` — Alice moves first, so a positive final differential means she comes out ahead.

The DP also applies to Predict the Winner (#486), where the parity guarantees may be absent.

**DP time complexity:** O(n²), with constant work per interval.

**DP space complexity:** O(n²) for the table.

## Walkthrough

Use `piles = [4, 1, 7, 3]`.

The even-indexed piles total 11 and the odd-indexed piles total 4. Alice takes the leftmost 4, Bob takes either end, and Alice can then take 7. This illustrates the parity strategy. The interval DP gives the same result:

1. A single pile gives its own value as the score difference. For the adjacent pairs `[4, 1]`, `[1, 7]`, and `[7, 3]`, the best differences are 3, 6, and 4.
2. For `[4, 1, 7]`, choosing 4 gives `4 - 6 = -2` and choosing 7 gives `7 - 3 = 4`. The best is 4. For `[1, 7, 3]`, both choices give `-3`.
3. From the full row, taking 4 yields `4 - (-3) = 7`. Taking 3 yields `3 - 4 = -1`. Alice can force a positive difference of 7.

The output is `true`.

## Common mistakes

- Subtract the remaining interval's best difference. That state is measured from the next player's perspective.
- Fill shorter intervals first so both next states are available. Interior piles become legal only when they reach an end.

## Follow-ups

- *Math argument:* with an even number of piles, Alice can take all odd-indexed or all even-indexed piles, whichever total is larger.
- *The DP view* (best score difference over `[i, j]`) generalizes to variants without that guarantee.
