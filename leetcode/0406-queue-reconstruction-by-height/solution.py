from typing import List


class Solution:
    def reconstructQueue(self, people: List[List[int]]) -> List[List[int]]:
        n = len(people)
        free = [i & -i for i in range(n + 1)]
        result = [[] for _ in people]

        for height, ahead in sorted(people, key=lambda person: (person[0], -person[1])):
            rank = ahead + 1
            index = 0
            step = 1 << (n.bit_length() - 1)
            while step:
                probe = index + step
                if probe <= n and free[probe] < rank:
                    index = probe
                    rank -= free[probe]
                step >>= 1

            result[index] = [height, ahead]
            index += 1
            while index <= n:
                free[index] -= 1
                index += index & -index

        return result
