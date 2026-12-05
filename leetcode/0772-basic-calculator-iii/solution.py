class Solution:
    def calculate(self, s: str) -> int:
        def apply(total: int, term: int, op: str, value: int) -> tuple[int, int]:
            if op == "+":
                return total + term, value
            if op == "-":
                return total + term, -value
            if op == "*":
                return total, term * value

            quotient = abs(term) // abs(value)
            if (term < 0) != (value < 0):
                quotient = -quotient
            return total, quotient

        frames = []
        total = term = value = 0
        op = "+"
        for i in range(len(s) + 1):
            ch = s[i] if i < len(s) else "+"  # Flush the final term.
            if ch == " ":
                continue
            if ch.isdigit():
                value = value * 10 + int(ch)
            elif ch == "(":
                frames.append((total, term, op))
                total = term = value = 0
                op = "+"
            else:
                total, term = apply(total, term, op, value)
                if ch == ")":
                    value = total + term
                    total, term, op = frames.pop()
                else:
                    op = ch
                    value = 0

        return total + term
