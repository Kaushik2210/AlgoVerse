from typing import List


class Solution:
    def openLock(self, deadends: List[str], target: str) -> int:
        goal = int(target)
        unavailable = bytearray(10000)
        for dead in deadends:
            unavailable[int(dead)] = 1
        if unavailable[0] or unavailable[goal]:
            return -1
        if goal == 0:
            return 0

        front, back = {0}, {goal}
        unavailable[0] = unavailable[goal] = 1
        turns = 0
        while front and back:
            if len(front) > len(back):
                front, back = back, front
            next_front = set()
            turns += 1

            for state in front:
                for place in (1, 10, 100, 1000):
                    digit = state // place % 10
                    up = (1 if digit < 9 else -9) * place
                    down = (-1 if digit > 0 else 9) * place
                    for candidate in (state + up, state + down):
                        if candidate in back:
                            return turns
                        if not unavailable[candidate]:
                            unavailable[candidate] = 1
                            next_front.add(candidate)
            front = next_front

        return -1
