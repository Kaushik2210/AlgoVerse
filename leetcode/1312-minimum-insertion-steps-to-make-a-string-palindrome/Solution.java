class Solution {
    public int minInsertions(String s) {
        if (s.isEmpty()) return 0;

        int n = s.length();
        int[] row = new int[n];
        for (int left = n - 1; left >= 0; left--) {
            int prevInner = 0;
            for (int right = left + 1; right < n; right++) {
                int below = row[right];
                row[right] = s.charAt(left) == s.charAt(right)
                        ? prevInner : 1 + Math.min(below, row[right - 1]);
                prevInner = below;
            }
        }
        return row[n - 1];
    }
}
