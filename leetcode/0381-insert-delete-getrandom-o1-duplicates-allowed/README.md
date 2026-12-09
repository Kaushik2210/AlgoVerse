# 381. Insert Delete GetRandom O(1) - Duplicates allowed

**Commonly asked at:** Amazon, Google

Same as Insert Delete GetRandom O(1) (380), but the collection may now contain duplicate values. `insert(val)` returns whether `val` was *not already present at all* (i.e., true only the first time a given value is inserted), `remove(val)` removes one occurrence of `val` if any exist, and `getRandom()` returns a random element where each individual element (not each distinct value) is equally likely — so a value with more copies should be more likely to come up.

**Example:**
```
RandomizedCollection s = new RandomizedCollection();
s.insert(1);   // true, 1 is new
s.insert(1);   // false, 1 already existed
s.insert(2);   // true, 2 is new
s.getRandom(); // 1 with probability 2/3, 2 with probability 1/3
s.remove(1);   // true, removes one copy of 1
```

## Approach

Store one entry in a backing array for each occurrence. A hash map gives each value a list of its occupied array indices. Each array entry holds the value and its position within that value's index list, so a moved entry can update its index directly.

- `insert(val)` appends the new array index to the value's index list and appends the entry to the array. It returns true if this is the first current occurrence of the value.
- `remove(val)` looks up the value without creating a map entry. If present, it pops the last index from the value's list and pops the tail entry from the array. If the removed occurrence left a hole, move the tail entry there and update its index using the stored position. This also works when both occurrences have the same value because their positions in the index list are distinct. Delete the map entry when its list becomes empty.
- `getRandom()` samples uniformly across the backing array and returns the sampled value. Each duplicate contributes one equally likely entry.

**Time complexity:** O(1) average per operation, with amortized O(1) list appends and pops. Updating the moved entry's index takes one indexed assignment.

**Space complexity:** O(n) for the current entries and index lists, where n counts occurrences. The Python dictionary can retain capacity proportional to the peak number of distinct values.

## Walkthrough

Insert 4, 7, then another 4. The array holds one entry per occurrence. The table shows just the values in the array.

```text
operation                    array    indices for 4    indices for 7
after all inserts            [4,7,4]  [0,2]            [1]
remove 7                     [4,4]    [0,1]            absent
remove one 4                 [4]      [0]              absent
```

Removing 7 moves the tail 4 from array index 2 to index 1. That entry points to position 1 in the index list for 4, so update that position to 1. Before the first removal, sampling an array position gives 4 a probability of `2/3`.

## Common mistakes

- Keep every occurrence in the array. Sampling distinct keys would give 4 and 7 equal probabilities in the initial state.
- Update the moved occurrence at its stored position. This keeps its array index correct even when both occurrences have the same value.
- Use a lookup that leaves the map alone on a miss, and delete a value's mapping after removing its last occurrence.

## Follow-ups

- *Map value to a set of indices.* A removal swaps with the last element and updates both sets.
- *Return value of `insert`:* true only when the value was not present before.
