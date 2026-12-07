class Solution:
    def addStrings(self, num1: str, num2: str) -> str:
        i, j = len(num1) - 1, len(num2) - 1
        carry = 0
        digits = bytearray()
        zero = ord("0")

        while i >= 0 or j >= 0 or carry:
            d1 = ord(num1[i]) - zero if i >= 0 else 0
            d2 = ord(num2[j]) - zero if j >= 0 else 0
            total = d1 + d2 + carry
            digits.append(zero + total % 10)
            carry = total // 10
            i -= 1
            j -= 1

        digits.reverse()
        return digits.decode("ascii")
