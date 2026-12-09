from typing import List


class Solution:
    def longestPath(self, parent: List[int], s: str) -> int:
        remaining_children = [0] * len(parent)
        for node in range(1, len(parent)):
            remaining_children[parent[node]] += 1

        ready = [node for node, count in enumerate(remaining_children) if count == 0]
        longest_down = [1] * len(parent)
        answer = 1

        while ready:
            node = ready.pop()
            ancestor = parent[node]
            if ancestor == -1:
                continue

            if s[node] != s[ancestor]:
                answer = max(answer, longest_down[node] + longest_down[ancestor])
                longest_down[ancestor] = max(longest_down[ancestor], 1 + longest_down[node])

            remaining_children[ancestor] -= 1
            if remaining_children[ancestor] == 0:
                ready.append(ancestor)

        return answer
