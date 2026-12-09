class Solution:
    def mySqrt(self, x: int) -> int:
        if x < 2:
            return x

        estimate = 1 << ((x.bit_length() + 1) // 2)
        while True:
            next_estimate = (estimate + x // estimate) // 2
            if next_estimate >= estimate:
                return estimate
            estimate = next_estimate
