class Solution:
    def addBinary(self, a: str, b: str) -> str:
        i, j = len(a) - 1, len(b) - 1
        carry = 0
        bits = bytearray()
        zero = ord("0")

        while i >= 0 or j >= 0 or carry:
            bit1 = i >= 0 and a[i] == "1"
            bit2 = j >= 0 and b[j] == "1"
            total = bit1 + bit2 + carry
            bits.append(zero + (total & 1))
            carry = total // 2
            i -= 1
            j -= 1

        bits.reverse()
        return bits.decode("ascii")
