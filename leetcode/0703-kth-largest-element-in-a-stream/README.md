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

- On init, Python heapifies a copy of the input and removes the smallest values until at most k remain. Java and C++ feed each initial number through the same capped-heap operation used by add.
- On `add(val)`, push `val` onto the heap. If the heap now has more than `k` elements, pop the smallest one off — it can't be the answer anymore since there are already `k` values bigger than or equal to it in the heap. Either way, the heap's root after this is the `k`th largest.

This keeps the heap small (size `k`) instead of tracking the entire stream, and each `add` is just a couple of O(log k) heap operations.

**Time complexity:** Python heapifies n values in O(n) and makes at most max(0, n - k) removals at O(log(n + 1)) each. Java and C++ initialize in O(n log(k + 1)). Each subsequent add costs O(log(k + 1)).

**Space complexity:** The retained heap stores at most k entries after each operation. Python uses O(n) space during initialization for the full input copy. Java and C++ maintain O(k) heap space throughout.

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
