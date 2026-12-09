# 1146. Snapshot Array

**Commonly asked at:** Amazon, Google

Design an array that supports taking a snapshot of its state and can retrieve the value at any given index as it was at any past snapshot:

- `SnapshotArray(int length)` — initializes an array-like data structure with `length` indices, all starting at 0.
- `void set(index, val)` — sets the value at `index` to `val`.
- `int snap()` — takes a snapshot of the array and returns the `snap_id`, the total number of snapshots taken so far minus 1 (i.e. the ID of the snapshot just taken).
- `int get(index, snap_id)` — returns the value at `index` as it was at the time of the snapshot with the given `snap_id`.

**Example:**
```
Input:
["SnapshotArray", "set", "snap", "set", "get"]
[[3], [0, 5], [], [0, 6], [0, 0]]

Output:
[null, null, 0, null, 5]

Explanation:
SnapshotArray snapshotArr = new SnapshotArray(3); // 3 indices, all 0
snapshotArr.set(0, 5);   // index 0 is now 5
snapshotArr.snap();      // returns 0, snapshot 0 saved index 0 as 5
snapshotArr.set(0, 6);   // index 0 is now 6, but this happens AFTER snapshot 0
snapshotArr.get(0, 0);   // returns 5, the value at index 0 when snapshot 0 was taken
```

**Constraints:**
- 1 <= length <= 5 * 10^4
- 0 <= index < length
- 0 <= val <= 10^9
- 0 <= snap_id < number of times `snap()` has been called
- At most 5 * 10^4 calls total will be made to `set`, `snap`, and `get`

## Approach

The naive way to support this is to physically copy the whole array on every `snap()` call — but with up to 5*10^4 snapshots on a 5*10^4-length array, that's O(n) per snapshot and blows up to O(n^2) total, way too slow, and also wasteful since in practice most indices barely ever change between snapshots.

Keep a sorted history of `(snap_id, value)` pairs for each index. A write can add an entry tagged with the currently pending snapshot ID. Later snapshots inherit that value until another entry supersedes it. Taking a snapshot without any intervening writes adds no history entries.

- **`set(index, val)`**: append `(current_snap_id, val)` or update an entry already tagged with the pending snapshot ID. Python skips a write if the value is already current. If several pending writes restore the last saved value, Python drops the pending entry because the earlier entry already covers the snapshot.
- **`snap()`**: just increment and return a counter. No data is copied at all — O(1).
- **`get(index, snap_id)`**: binary search that index's history for the last entry whose `snap_id` is `<=` the requested one (every history list is naturally sorted by snap_id since writes only append with an increasing counter). That's the value that was "current" at the time of that snapshot. If nothing was ever set before that snapshot, the initial `(0, 0)` entry covers it.

**Time complexity:** O(1) amortized for `set` and O(1) for `snap`. A `get` costs O(log(h + 1)) for an index with `h` stored entries.

**Space complexity:** O(n + m) in the worst case, where `n` is the array length and `m` is the total number of `set` calls. Python keeps one initial entry per index plus one entry for every later snapshot that changes that index, with at most one pending entry per index.

## Walkthrough

Create `SnapshotArray(2)`. Set index `0` to `4`, then to `7` before calling `snap()`. The history for that index contains just `[0, 7]`, and the call returns snapshot ID `0`. Take another snapshot without changing index `0`, receiving ID `1`. Set index `0` to `9` and take snapshot `2`. Its history is now `[[0, 7], [2, 9]]`. Reading index `0` at snapshots `0`, `1`, and `2` gives `7`, `7`, and `9`. Reading untouched index `1` at snapshot `2` gives `0`.

Before taking snapshot `3`, write `4` and then `9` to index `0`. Python drops the pending change and keeps the history at `[[0, 7], [2, 9]]`. After taking snapshot `3`, `get(0, 3)` still returns `9`.

## Common mistakes

- Overwrite the entry for the current snapshot ID when several writes happen before a snapshot is taken.
- Find the last recorded snapshot at or before the requested ID. Snapshot `1` has no exact entry for index `0`.
- Keep the initial value zero available at every index. Untouched positions must still be readable.

## Follow-ups

- *Per index:* a list of `(snapshot id, value)` entries. `get` binary searches for the last entry at most the snapshot id.
- *Memory:* snapshots copy nothing, only changes are stored.
