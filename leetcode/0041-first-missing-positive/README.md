# 41. First Missing Positive

Given an integer array, return the smallest positive integer that does not occur in it. The algorithm must use linear time and constant auxiliary space.

For `[1,2,0]`, return 3. For `[3,4,-1,1]`, return 2.

## Approach

For an array of length n, the answer lies between 1 and n + 1. Any value outside 1 through n cannot occupy one of those first n candidate positions.

Walk the array and place each in-range value v at index v - 1. Swap until the current value is out of range or its target already contains it. The second condition prevents duplicate values from causing an endless swap. Then scan from the beginning. The first position i that does not contain i + 1 identifies the answer. If every position matches, return n + 1.

The algorithm rearranges the input array.

**Time complexity:** O(n). Each swap places at least one value into its final position.

**Auxiliary space:** O(1).

## Walkthrough

For `[3,4,-1,1]`, place 3 at index 2, producing `[-1,4,3,1]`. Place 4 at index 3, producing `[-1,1,3,4]`. Finally, place 1 at index 0, producing `[1,-1,3,4]`. The second position lacks 2, so return 2.

## Common mistakes

- Check that a value is in range before using it as an index.
- Stop swapping when the destination already holds that value.
- Return n + 1 when every value from 1 through n is present.
