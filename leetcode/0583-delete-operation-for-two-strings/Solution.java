class Solution {
    public int minDistance(String a, String b) {
        if (a.length() < b.length()) return minDistance(b, a);

        int[] row = new int[b.length() + 1];
        for (int i = 0; i < a.length(); i++) {
            int diagonal = 0;
            for (int j = 1; j < row.length; j++) {
                int above = row[j];
                row[j] = a.charAt(i) == b.charAt(j - 1) ? diagonal + 1 : Math.max(above, row[j - 1]);
                diagonal = above;
            }
        }
        return a.length() + b.length() - 2 * row[b.length()];
    }
}
