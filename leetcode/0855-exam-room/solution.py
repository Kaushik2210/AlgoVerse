from heapq import heapify, heappop, heappush


class ExamRoom:
    def __init__(self, n: int):
        self.n = n
        self.left = {n: -1}
        self.right = {-1: n}
        self.gaps = {(-1, n)}
        self.heap = [self._entry(-1, n)]

    def _entry(self, a: int, b: int) -> tuple[int, int, int, int]:
        if a == -1:
            return -b, 0, a, b
        if b == self.n:
            return a - self.n + 1, self.n - 1, a, b
        distance = (b - a) // 2
        return -distance, a + distance, a, b

    def _add_gap(self, a: int, b: int) -> None:
        if b - a > 1:
            self.gaps.add((a, b))
            heappush(self.heap, self._entry(a, b))

    def _compact(self) -> None:
        if len(self.heap) > 2 * len(self.gaps):
            self.heap = [self._entry(a, b) for a, b in self.gaps]
            heapify(self.heap)

    def seat(self) -> int:
        while self.heap:
            _, chosen, a, b = heappop(self.heap)
            if (a, b) in self.gaps:
                break
        else:
            raise IndexError("No free seat")

        self.gaps.remove((a, b))
        self.right[a] = self.left[b] = chosen
        self.left[chosen], self.right[chosen] = a, b
        self._add_gap(a, chosen)
        self._add_gap(chosen, b)
        self._compact()
        return chosen

    def leave(self, p: int) -> None:
        a, b = self.left.pop(p), self.right.pop(p)
        self.gaps.discard((a, p))
        self.gaps.discard((p, b))
        self.right[a], self.left[b] = b, a
        self._add_gap(a, b)
        self._compact()
