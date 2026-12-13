class Solution {
    public boolean isMatch(String s, String p) {
        boolean[] matches = new boolean[p.length() + 1];
        matches[0] = true;
        for (int j = 1; j < matches.length && p.charAt(j - 1) == '*'; j++) {
            matches[j] = true;
        }

        for (int i = 0; i < s.length(); i++) {
            boolean diagonal = matches[0];
            matches[0] = false;
            for (int j = 1; j < matches.length; j++) {
                boolean above = matches[j];
                char token = p.charAt(j - 1);
                if (token == '*') {
                    matches[j] = matches[j - 1] || above;
                } else {
                    matches[j] = diagonal && (token == '?' || token == s.charAt(i));
                }
                diagonal = above;
            }
        }
        return matches[p.length()];
    }
}
