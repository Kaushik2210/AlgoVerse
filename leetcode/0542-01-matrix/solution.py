from typing import List


class Solution:
    def updateMatrix(self, mat: List[List[int]]) -> List[List[int]]:
        rows, cols = len(mat), len(mat[0])
        far = rows + cols
        distance = [[0 if value == 0 else far for value in row] for row in mat]

        for row in range(rows):
            for col in range(cols):
                if row > 0:
                    distance[row][col] = min(distance[row][col], distance[row - 1][col] + 1)
                if col > 0:
                    distance[row][col] = min(distance[row][col], distance[row][col - 1] + 1)

        for row in range(rows - 1, -1, -1):
            for col in range(cols - 1, -1, -1):
                if row + 1 < rows:
                    distance[row][col] = min(distance[row][col], distance[row + 1][col] + 1)
                if col + 1 < cols:
                    distance[row][col] = min(distance[row][col], distance[row][col + 1] + 1)

        return distance
