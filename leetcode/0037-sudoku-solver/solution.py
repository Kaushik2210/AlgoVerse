from typing import List


class Solution:
    def solveSudoku(self, board: List[List[str]]) -> None:
        rows = [0] * 9
        cols = [0] * 9
        boxes = [0] * 9
        empty = []
        all_digits = (1 << 9) - 1

        for row in range(9):
            for col in range(9):
                box = (row // 3) * 3 + col // 3
                value = board[row][col]
                if value == ".":
                    empty.append((row, col, box))
                else:
                    bit = 1 << (int(value) - 1)
                    rows[row] |= bit
                    cols[col] |= bit
                    boxes[box] |= bit

        def solve(depth: int) -> bool:
            if depth == len(empty):
                return True

            best_index = depth
            best_count = 10
            choices = 0
            for i in range(depth, len(empty)):
                row, col, box = empty[i]
                available = all_digits & ~(rows[row] | cols[col] | boxes[box])
                count = available.bit_count()
                if count == 0:
                    return False
                if count < best_count:
                    best_index, best_count, choices = i, count, available
                    if count == 1:
                        break

            empty[depth], empty[best_index] = empty[best_index], empty[depth]
            row, col, box = empty[depth]
            while choices:
                bit = choices & -choices
                choices ^= bit
                board[row][col] = str(bit.bit_length())
                rows[row] |= bit
                cols[col] |= bit
                boxes[box] |= bit

                if solve(depth + 1):
                    return True

                rows[row] ^= bit
                cols[col] ^= bit
                boxes[box] ^= bit
                board[row][col] = "."

            empty[depth], empty[best_index] = empty[best_index], empty[depth]
            return False

        solve(0)
