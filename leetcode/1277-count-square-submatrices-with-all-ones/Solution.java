class Solution {
    public int countSquares(int[][] matrix) {
        int[] sides = new int[matrix[0].length + 1];
        int total = 0;
        for (int[] row : matrix) {
            int diagonal = 0;
            for (int col = 1; col < sides.length; col++) {
                int above = sides[col];
                sides[col] = row[col - 1] == 0
                        ? 0 : 1 + Math.min(diagonal, Math.min(above, sides[col - 1]));
                total += sides[col];
                diagonal = above;
            }
        }
        return total;
    }
}
