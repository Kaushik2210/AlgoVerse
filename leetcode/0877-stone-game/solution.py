from typing import List


class Solution:
    def stoneGame(self, piles: List[int]) -> bool:
        # The even pile count lets Alice commit to either original index parity.
        # The odd total guarantees that one parity contains more stones.
        return True
