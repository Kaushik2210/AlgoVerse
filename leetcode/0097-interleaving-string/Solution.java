class Solution {
    public boolean isInterleave(String s1, String s2, String s3) {
        if (s1.length() + s2.length() != s3.length()) return false;
        if (s1.length() < s2.length()) return isInterleave(s2, s1, s3);

        boolean[] reachable = new boolean[s2.length() + 1];
        reachable[0] = true;
        for (int j = 1; j < reachable.length; j++) {
            reachable[j] = reachable[j - 1] && s2.charAt(j - 1) == s3.charAt(j - 1);
        }
        for (int i = 1; i <= s1.length(); i++) {
            reachable[0] = reachable[0] && s1.charAt(i - 1) == s3.charAt(i - 1);
            for (int j = 1; j < reachable.length; j++) {
                char next = s3.charAt(i + j - 1);
                reachable[j] = (reachable[j] && s1.charAt(i - 1) == next)
                        || (reachable[j - 1] && s2.charAt(j - 1) == next);
            }
        }
        return reachable[s2.length()];
    }
}
