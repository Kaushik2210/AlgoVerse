from typing import List


class Solution:
    def wordsTyping(self, sentence: List[str], rows: int, cols: int) -> int:
        repeated = " ".join(sentence) + " "
        length = len(repeated)
        shift = [0] * length
        for i, char in enumerate(repeated):
            if char == " ":
                shift[i] = 1
            elif i and repeated[i - 1] != " ":
                shift[i] = shift[i - 1] - 1

        position = row = 0
        seen = {}
        while row < rows:
            offset = position % length
            if offset in seen:
                previous_row, previous_position = seen[offset]
                period = row - previous_row
                cycles = (rows - row) // period
                if cycles:
                    row += cycles * period
                    position += cycles * (position - previous_position)
                    continue
            else:
                seen[offset] = (row, position)

            end = position + cols
            position = end + shift[end % length]
            row += 1

        return position // length
