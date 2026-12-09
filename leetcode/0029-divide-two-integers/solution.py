class Solution:
    def divide(self, dividend: int, divisor: int) -> int:
        if divisor == 0:
            raise ZeroDivisionError("division by zero")

        negative = (dividend < 0) != (divisor < 0)
        remaining = abs(dividend)
        divisor_magnitude = abs(divisor)
        max_shift = remaining.bit_length() - divisor_magnitude.bit_length()
        quotient = 0

        for shift in range(max_shift, -1, -1):
            chunk = divisor_magnitude << shift
            if chunk <= remaining:
                remaining -= chunk
                quotient |= 1 << shift

        if negative:
            quotient = -quotient
        return max(-(1 << 31), min((1 << 31) - 1, quotient))
