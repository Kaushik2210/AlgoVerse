class Solution:
    def countSubstrings(self, s: str) -> int:
        text = "#" + "#".join(s) + "#"
        size = len(text)
        radii = [0] * size
        center = right = 0
        count = 0

        for i in range(size):
            radius = 0
            if i < right:
                mirror = 2 * center - i
                radius = min(radii[mirror], right - i)

            while i - radius > 0 and i + radius + 1 < size:
                if text[i - radius - 1] != text[i + radius + 1]:
                    break
                radius += 1

            radii[i] = radius
            if i + radius > right:
                center, right = i, i + radius

            count += (radius + 1) // 2

        return count
