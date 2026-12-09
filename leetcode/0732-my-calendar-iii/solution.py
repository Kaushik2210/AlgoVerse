class MyCalendarThree:
    def __init__(self):
        self.maximum = {}
        self.increments = {}

    def book(self, start: int, end: int) -> int:
        def add(index: int, low: int, high: int) -> None:
            if start <= low and high <= end:
                self.increments[index] = self.increments.get(index, 0) + 1
                self.maximum[index] = self.maximum.get(index, 0) + 1
                return

            mid = (low + high) // 2
            left = 2 * index
            right = left + 1
            if start < mid:
                add(left, low, mid)
            if end > mid:
                add(right, mid, high)
            self.maximum[index] = self.increments.get(index, 0) + max(
                self.maximum.get(left, 0), self.maximum.get(right, 0)
            )

        add(1, 0, 10**9)
        return self.maximum[1]
