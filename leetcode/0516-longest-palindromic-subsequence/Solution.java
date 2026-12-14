class Solution {
    public int longestPalindromeSubseq(String s) {
        if (s.isEmpty()) return 0;

        int n = s.length();
        int[] row = new int[n];
        for (int left = n - 1; left >= 0; left--) {
            row[left] = 1;
            int prevInner = 0;
            for (int right = left + 1; right < n; right++) {
                int below = row[right];
                row[right] = s.charAt(left) == s.charAt(right)
                        ? prevInner + 2 : Math.max(below, row[right - 1]);
                prevInner = below;
            }
        }
        return row[n - 1];
    }
}
