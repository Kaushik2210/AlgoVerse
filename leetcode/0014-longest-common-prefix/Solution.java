class Solution {
    public String longestCommonPrefix(String[] strs) {
        if (strs.length == 0) return "";
        int length = strs[0].length();
        for (int i = 1; i < strs.length && length > 0; i++) {
            int end = Math.min(length, strs[i].length());
            int matched = 0;
            while (matched < end && strs[0].charAt(matched) == strs[i].charAt(matched)) {
                matched++;
            }
            length = matched;
        }
        return strs[0].substring(0, length);
    }
}
