# 432. All Oone Data Structure

**Commonly asked at:** Amazon, Google

Design a data structure that stores a stream of strings and supports all of the following in **O(1) average time**:

- `AllOne()` — initialize the data structure with an empty stream of strings.
- `inc(String key)` — increment the count of `key` by 1. If `key` doesn't exist, insert it with a count of 1.
- `dec(String key)` — decrement the count of `key` by 1. If the count reaches 0, remove it entirely. If `key` doesn't exist, do nothing.
- `getMaxKey()` — return any key with the highest count. Return `""` if no string is stored.
- `getMinKey()` — return any key with the lowest count. Return `""` if no string is stored.

**Example:**
```
Input:
["AllOne", "inc", "inc", "getMaxKey", "getMinKey", "inc", "getMaxKey", "getMinKey"]
[[], ["hello"], ["hello"], [], [], ["leet"], [], []]

Output:
[null, null, null, "hello", "hello", null, "hello", "leet"]

Explanation:
AllOne obj = new AllOne();
obj.inc("hello");         // counts: {hello: 1}
obj.inc("hello");         // counts: {hello: 2}
obj.getMaxKey();          // "hello" (only key, count 2)
obj.getMinKey();          // "hello" (only key, count 2)
obj.inc("leet");          // counts: {hello: 2, leet: 1}
obj.getMaxKey();          // "hello" (count 2 beats leet's count 1)
obj.getMinKey();          // "leet" (count 1 is lower than hello's count 2)
```

**Constraints:**
- 1 <= key.length <= 10
- key consists of lowercase English letters
- It's guaranteed that for each call to `dec`, `key` is existing in the data structure
- At most 5 * 10^4 calls total will be made to `inc`, `dec`, `getMaxKey`, and `getMinKey`

## Approach

Keep a doubly linked list of count buckets, ordered from lowest to highest. Incrementing or decrementing a key moves it by one count, so its destination is an adjacent bucket. Create that bucket if necessary and unlink the old bucket when it becomes empty.

The Python implementation stores each bucket's keys in a dense list and maps every key to its bucket and list index. To remove a key, pop the list's last key. If the removed position was earlier, move the popped key there and update its index. Adding a key appends it to the destination list. This lets either getter read the last key directly without scanning deleted entries.

The minimum bucket is immediately after the head sentinel. The maximum bucket is immediately before the tail sentinel. When there are no buckets between the sentinels, both getters return an empty string.

Java keeps each bucket's keys in a linked hash set so a getter can take the first key even after most entries have been removed. C++ keeps buckets in a list and indexes each key by its bucket iterator. Removing an empty bucket releases it immediately; the list also releases any remaining buckets when the object is destroyed.

**Time complexity:** O(1) average amortized time per update and O(1) time per getter.

**Space complexity:** O(n), where n is the number of keys.

## Walkthrough

Start with an empty `AllOne` and call `inc("oak")`, `inc("elm")`, `inc("oak")`, `dec("elm")`, and `dec("oak")` in order.

1. The first two calls put both keys in the count-1 bucket. The third moves `oak` into a new count-2 bucket, so `getMinKey()` returns `"elm"` and `getMaxKey()` returns `"oak"`.
2. Decrementing `elm` removes it from the position map and unlinks its empty bucket.
3. Decrementing `oak` then creates a count-1 bucket immediately before its old bucket, moves `oak`, and unlinks the empty count-2 bucket.

Both getters now return `"oak"`.

## Common mistakes

- Update the position map when a key changes buckets and when a swap moves another key into its slot.
- Unlink a bucket as soon as its last key leaves. Each getter expects the bucket next to its sentinel to contain a key.
- When several keys share an extreme count, accept any key in that bucket in tests.

## Follow-ups

- *Doubly linked list of count buckets,* each holding a set of keys, plus a map from key to its bucket.
- *Increment moves a key one bucket right;* decrement moves it left. Min and max are the ends of the list.
