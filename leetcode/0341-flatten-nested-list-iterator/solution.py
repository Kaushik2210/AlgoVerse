# LeetCode supplies NestedInteger.


class NestedIterator:
    def __init__(self, nestedList):
        self.stack = [iter(nestedList)]
        self.pending = None

    def hasNext(self) -> bool:
        if self.pending is not None:
            return True

        while self.stack:
            item = next(self.stack[-1], None)
            if item is None:
                self.stack.pop()
            elif item.isInteger():
                self.pending = item.getInteger()
                return True
            else:
                self.stack.append(iter(item.getList()))

        return False

    def next(self) -> int:
        if not self.hasNext():
            raise StopIteration
        value = self.pending
        self.pending = None
        return value
