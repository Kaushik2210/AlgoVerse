# 1649. Create Sorted Array through Instructions

> **Note:** Solved and verified independently against hand-built test cases.

You're given an integer array `instructions`. You build another array one element at a time by inserting `instructions[i]` into it in order, always keeping it sorted (like an insertion sort). The cost of inserting `instructions[i]` is `min(count of currently-inserted elements strictly less than instructions[i], count of currently-inserted elements strictly greater than instructions[i])`. Return the total cost of inserting every element, modulo 10^9 + 7.

**Example 1:**
```
Input: instructions = [1,5,6,2]
Output: 1
Explanation: insert 1 (cost 0) -> [1]. insert 5 (cost 0) -> [1,5]. insert 6 (cost 0) -> [1,5,6]. insert 2: less=1 (just "1"), greater=2 ("5","6"), cost=min(1,2)=1 -> total 1.
```

**Example 2:**
```
Input: instructions = [1,2,3,6,5,4]
Output: 3
```

**Constraints:**
- 1 <= instructions.length <= 10^5
- 1 <= instructions[i] <= 10^5

## Approach

For each element, the cost only depends on two counts of previously-inserted values — how many are less than it, and how many are greater — both of which are classic "count of elements <= x among what's been seen so far" range queries. A Fenwick tree (Binary Indexed Tree) over the value domain `[1, max(instructions)]` answers exactly that kind of prefix-count query in O(log(maxVal)), and supports point updates (adding one more occurrence of a value) just as fast.

Process `instructions` left to right. Each insertion increments the frequency at value `v`, and the BIT maintains prefix counts over those frequencies. Compute both counts before inserting `instructions[i]`.

- `less = bit.query(instructions[i] - 1)` — the count of everything strictly smaller (prefix sum up to one below the value).
- `greater = i - bit.query(instructions[i])` — `i` is how many elements have been inserted before this one, and `bit.query(instructions[i])` is how many of them are `<= instructions[i]`, so subtracting gives strictly greater.

Add `min(less, greater)` to the running cost, then insert `instructions[i]` into the BIT with a point update, and move to the next element. Take the total modulo 10^9+7 at the end (it's fine to sum without modding along the way since n and maxVal are both bounded by 10^5, keeping the running total well within a 64-bit range, though many implementations mod along the way as a habit).

**Time complexity:** O(maxVal + n log(maxVal + 1)). Initializing the tree takes O(maxVal), and each insertion makes two prefix queries and one update.

**Space complexity:** O(maxVal) for the Fenwick tree array.

## Walkthrough

Use `instructions = [5, 2, 4, 4, 3]`.

1. Insert `5` into the empty array for cost `0`. Insert `2` for cost `0` because there are no smaller values. The array is now `[2, 5]`.
2. Insert the first `4` with one smaller and one greater value. The cost is `1` and the array is `[2, 4, 5]`.
3. Insert the second `4`. The counts are still one smaller and one greater, so the cost is `1` and the array is `[2, 4, 4, 5]`.
4. Insert `3` with one smaller and three greater values. The cost is `1` and the array is `[2, 3, 4, 4, 5]`.

The output is `0 + 0 + 1 + 1 + 1 = 3`.

## Common mistakes

- Query through `value - 1` for the smaller count. To get the greater count, subtract the prefix through `value` from the number already inserted.
- Add one occurrence to the tree after computing the current cost. Every duplicate still needs its own update.
