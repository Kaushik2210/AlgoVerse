class Solution {
    public int numDistinct(String s, String t) {
        if (s.length() < t.length()) return 0;
        int[] counts = new int[t.length() + 1];
        counts[0] = 1;
        for (int i = 0; i < s.length(); i++) {
            for (int j = Math.min(i + 1, t.length()); j > 0; j--) {
                if (s.charAt(i) == t.charAt(j - 1)) {
                    long next = (long) counts[j] + counts[j - 1];
                    counts[j] = (int) Math.min(next, Integer.MAX_VALUE);
                }
            }
        }
        return counts[t.length()];
    }
}
