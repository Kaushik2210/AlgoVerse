# LeetCode supplies NestedInteger.


class Solution:
    def deserialize(self, s: str) -> 'NestedInteger':
        if s[0] != "[":
            return NestedInteger(int(s))

        stack = []
        number_start = None
        for i, char in enumerate(s):
            if char == "[":
                stack.append(NestedInteger())
            elif char in ",]":
                if number_start is not None:
                    stack[-1].add(NestedInteger(int(s[number_start:i])))
                    number_start = None
                if char == "]":
                    complete = stack.pop()
                    if not stack:
                        return complete
                    stack[-1].add(complete)
            elif number_start is None:
                number_start = i

        raise ValueError("Unclosed nested list")
