# 703. Kth Largest Element in a Stream

**Commonly asked at:** Amazon

Design a class that finds the `k`th largest element in a stream of numbers. Implement `KthLargest`:
- `KthLargest(int k, int[] nums)` initializes the object with the integer `k` and an initial stream of numbers.
- `int add(int val)` appends `val` to the stream and returns the element representing the `k`th largest element in the stream so far.

**Example:**
```
Input: k = 3, nums = [4,5,8,2]
add(3)  -> 4
add(5)  -> 5
add(10) -> 5
add(9)  -> 8
add(4)  -> 8
```

**Constraints:**
- 1 <= k <= 10^4
- 0 <= nums.length <= 10^4
- -10^4 <= nums[i] <= 10^4
- -10^4 <= val <= 10^4
- At most 10^4 calls to `add`
- It's guaranteed there'll be at least `k` elements in the array when you search for the `k`th element

## Approach

Re-sorting the whole stream on every `add` call would work but is wasteful — O(n log n) per insertion when all you actually need is a single number: the `k`th largest so far.

The trick is to only ever keep the `k` largest elements seen so far, in a min-heap of size `k`. The smallest element among those top `k` — the heap's root — is by definition the `k`th largest overall, since each other retained value is at least as large, and each discarded value is at most as large. So:

- Python heapifies only the first `k` initial values. It feeds any remaining initial values through the bounded heap one by one.
- If the heap still has fewer than `k` entries, push the new value. Otherwise, replace the old minimum only when the incoming value is larger. A value equal to or below the root leaves the retained multiset unchanged. The new root is the kth largest.

**Time complexity:** O(n log(k + 1)) worst-case initialization for n supplied values, and O(log(k + 1)) per addition.
**Space complexity:** O(k) heap entries throughout initialization and subsequent additions.

## Walkthrough

Start with `k = 2` and `nums = [4, 7, 7, 2]`. Initialization keeps the two copies of `7`. The retained values below are listed in sorted order for readability.

| Call | Values kept | Return value |
| --- | --- | --- |
| `add(6)` | `[7, 7]` | `7` |
| `add(9)` | `[7, 9]` | `7` |
| `add(10)` | `[9, 10]` | `9` |

When `10` arrives, the smallest retained value becomes `9`. With two retained values, this is the second largest in the full stream.

## Common mistakes

- Keep duplicates. Each occurrence occupies its own rank, so two copies of `7` can both belong in the heap.
- Return the min-heap root after trimming. It marks the lower boundary of the retained top `k` values.
- When the initial stream has fewer than `k` values, keep them all. The input guarantee ensures the first `add` has enough values to report a rank.

## Follow-ups

- *Min-heap of the k largest:* the top is the answer. Push each new value and pop when the size exceeds k.
- *Fewer than k elements* initially is allowed by the problem.
