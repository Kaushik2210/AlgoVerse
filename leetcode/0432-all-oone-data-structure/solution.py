class _Bucket:
    __slots__ = ("count", "keys", "prev", "next")

    def __init__(self, count=0):
        self.count = count
        self.keys = []
        self.prev = None
        self.next = None


class AllOne:
    def __init__(self):
        self.head = _Bucket()
        self.tail = _Bucket()
        self.head.next = self.tail
        self.tail.prev = self.head
        self.positions = {}  # key -> (bucket, index in bucket)

    def _insert_after(self, bucket, count):
        new_bucket = _Bucket(count)
        new_bucket.prev = bucket
        new_bucket.next = bucket.next
        bucket.next.prev = new_bucket
        bucket.next = new_bucket
        return new_bucket

    def _add_key(self, key, bucket):
        self.positions[key] = (bucket, len(bucket.keys))
        bucket.keys.append(key)

    def _remove_key(self, key, bucket, index):
        last_key = bucket.keys.pop()
        if index < len(bucket.keys):
            bucket.keys[index] = last_key
            self.positions[last_key] = (bucket, index)
        del self.positions[key]
        if not bucket.keys:
            bucket.prev.next = bucket.next
            bucket.next.prev = bucket.prev

    def inc(self, key: str) -> None:
        position = self.positions.get(key)
        bucket = self.head if position is None else position[0]
        count = bucket.count + 1
        target = bucket.next
        if target is self.tail or target.count != count:
            target = self._insert_after(bucket, count)

        if position is not None:
            self._remove_key(key, bucket, position[1])
        self._add_key(key, target)

    def dec(self, key: str) -> None:
        position = self.positions.get(key)
        if position is None:
            return

        bucket, index = position
        if bucket.count == 1:
            self._remove_key(key, bucket, index)
            return

        target = bucket.prev
        if target is self.head or target.count != bucket.count - 1:
            target = self._insert_after(target, bucket.count - 1)
        self._remove_key(key, bucket, index)
        self._add_key(key, target)

    def getMaxKey(self) -> str:
        bucket = self.tail.prev
        return bucket.keys[-1] if bucket is not self.head else ""

    def getMinKey(self) -> str:
        bucket = self.head.next
        return bucket.keys[-1] if bucket is not self.tail else ""


# Your AllOne object will be instantiated and called as such:
# obj = AllOne()
# obj.inc(key)
# obj.dec(key)
# param_3 = obj.getMaxKey()
# param_4 = obj.getMinKey()
