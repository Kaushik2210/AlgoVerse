class Solution {
    public boolean checkInclusion(String s1, String s2) {
        int width = s1.length();
        int length = s2.length();
        if (width > length) {
            return false;
        }
        if (width == 0) return true;
        int[] diff = new int[26];
        int mismatches = 0;
        for (int i = 0; i < width; i++) {
            mismatches += adjust(diff, s1.charAt(i) - 'a', -1);
        }
        for (int right = 0; right < length; right++) {
            if (right >= width) {
                mismatches += adjust(diff, s2.charAt(right - width) - 'a', -1);
            }
            mismatches += adjust(diff, s2.charAt(right) - 'a', 1);
            if (right >= width - 1 && mismatches == 0) {
                return true;
            }
        }
        return false;
    }

    private int adjust(int[] diff, int letter, int delta) {
        int before = diff[letter];
        diff[letter] += delta;
        return (diff[letter] != 0 ? 1 : 0) - (before != 0 ? 1 : 0);
    }
}
