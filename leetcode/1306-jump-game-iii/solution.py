from typing import List


class Solution:
    def canReach(self, arr: List[int], start: int) -> bool:
        n = len(arr)
        visited = [False] * n
        visited[start] = True
        stack = [start]

        while stack:
            i = stack.pop()
            jump = arr[i]
            if jump == 0:
                return True

            # Push the backward jump first so the forward jump is tried next.
            for j in (i - jump, i + jump):
                if 0 <= j < n and not visited[j]:
                    visited[j] = True
                    stack.append(j)

        return False
