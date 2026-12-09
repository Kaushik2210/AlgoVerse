class Solution:
    def decodeString(self, s: str) -> str:
        frames = []
        parts = []
        repeat = 0

        for char in s:
            if char.isdigit():
                repeat = repeat * 10 + int(char)
            elif char == "[":
                frames.append((parts, repeat))
                parts = []
                repeat = 0
            elif char == "]":
                parent, count = frames.pop()
                if count:
                    parent.append("".join(parts) * count)
                parts = parent
            else:
                parts.append(char)

        return "".join(parts)
