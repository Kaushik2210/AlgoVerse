# LeetCode supplies knows(a, b).


class Solution:
    def findCelebrity(self, n: int) -> int:
        candidate = 0
        witness = -1
        for person in range(1, n):
            if knows(candidate, person):
                witness, candidate = candidate, person

        for person in range(n):
            if person == candidate:
                continue
            if person < candidate and knows(candidate, person):
                return -1
            if person != witness and not knows(person, candidate):
                return -1
        return candidate
