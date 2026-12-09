from typing import List


class Solution:
    def restoreIpAddresses(self, s: str) -> List[str]:
        n = len(s)
        result = []
        parts = []

        def search(start: int, slots: int) -> None:
            if slots == 0:
                if start == n:
                    result.append(".".join(parts))
                return

            remaining = n - start
            if not slots <= remaining <= 3 * slots:
                return

            shortest = max(1, remaining - 3 * (slots - 1))
            longest = min(3, remaining - (slots - 1))
            if s[start] == "0":
                longest = min(longest, 1)

            for width in range(shortest, longest + 1):
                end = start + width
                part = s[start:end]
                if int(part) > 255:
                    break
                parts.append(part)
                search(end, slots - 1)
                parts.pop()

        search(0, 4)
        return result
