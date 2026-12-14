class Solution {
    public int maxUncrossedLines(int[] a, int[] b) {
        if (a.length < b.length) return maxUncrossedLines(b, a);

        int[] row = new int[b.length + 1];
        for (int i = 0; i < a.length; i++) {
            int diagonal = 0;
            for (int j = 1; j < row.length; j++) {
                int above = row[j];
                row[j] = a[i] == b[j - 1] ? diagonal + 1 : Math.max(above, row[j - 1]);
                diagonal = above;
            }
        }
        return row[b.length];
    }
}
