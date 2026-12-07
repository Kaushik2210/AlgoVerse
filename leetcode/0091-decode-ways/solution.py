class Solution:
    def numDecodings(self, s: str) -> int:
        if not s or s[0] == '0':
            return 0

        # prev2 = ways to decode s[:i-1], prev1 = ways to decode s[:i]
        prev2, prev1 = 1, 1  # prev2 covers the empty prefix before index 0
        previous = s[0]

        for i in range(1, len(s)):
            digit = s[i]
            current = prev1 if digit != '0' else 0
            if previous == '1' or (previous == '2' and digit <= '6'):
                current += prev2

            if current == 0:
                return 0

            prev2, prev1 = prev1, current
            previous = digit

        return prev1
