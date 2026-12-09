import heapq


class DinnerPlates:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.stacks = []  # list of stacks (each a python list)
        # Min-heap with one entry per non-full stack. Trimmed indices may
        # remain until they reach the top.
        self.available = []

    def push(self, val: int) -> None:
        # Discard trimmed indices before choosing a stack or reusing an index.
        while self.available and self.available[0] >= len(self.stacks):
            heapq.heappop(self.available)

        if not self.available:
            index = len(self.stacks)
            self.stacks.append([])
        else:
            index = heapq.heappop(self.available)

        self.stacks[index].append(val)

        # Still room after this push? Keep it around for next time.
        if len(self.stacks[index]) < self.capacity:
            heapq.heappush(self.available, index)

    def pop(self) -> int:
        return self.popAtStack(len(self.stacks) - 1)

    def popAtStack(self, index: int) -> int:
        if not (0 <= index < len(self.stacks)) or not self.stacks[index]:
            return -1

        stack = self.stacks[index]
        if len(stack) == self.capacity:
            heapq.heappush(self.available, index)
        value = stack.pop()

        while self.stacks and not self.stacks[-1]:
            self.stacks.pop()

        size = len(self.stacks)
        if len(self.available) > 2 * size:
            self.available = [i for i in self.available if i < size]
            heapq.heapify(self.available)

        return value


# Your DinnerPlates object will be instantiated and called as such:
# obj = DinnerPlates(capacity)
# obj.push(val)
# param_2 = obj.pop()
# param_3 = obj.popAtStack(index)
