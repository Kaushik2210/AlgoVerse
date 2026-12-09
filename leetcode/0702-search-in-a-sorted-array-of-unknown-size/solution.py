# ArrayReader is supplied by LeetCode.


class Solution:
    def search(self, reader: 'ArrayReader', target: int) -> int:
        if target >= (1 << 31) - 1:
            return -1

        low, high = 0, 1
        while True:
            value = reader.get(high)
            if value == target:
                return high
            if value > target:
                break
            low = high + 1
            high *= 2

        high -= 1  # The last probe is already known to be too large.
        while low <= high:
            mid = (low + high) // 2
            value = reader.get(mid)
            if value == target:
                return mid
            if value < target:
                low = mid + 1
            else:
                high = mid - 1
        return -1
