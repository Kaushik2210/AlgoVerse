from itertools import chain


class Solution:
    def calculate(self, s: str) -> int:
        total = term = num = 0
        op = "+"

        # The final operator flushes the last operand without copying the string.
        for ch in chain(s, "+"):
            if ch == " ":
                continue
            if ch.isdigit():
                num = num * 10 + int(ch)
                continue

            if op == "+" or op == "-":
                total += term
                term = num if op == "+" else -num
            elif op == "*":
                term *= num
            else:
                term = -(-term // num) if term < 0 else term // num
            op = ch
            num = 0

        return total + term
