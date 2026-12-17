class Solution {
    public int compareVersion(String version1, String version2) {
        int i = 0, j = 0;
        while (i < version1.length() || j < version2.length()) {
            int end1 = i, end2 = j;
            while (end1 < version1.length() && version1.charAt(end1) != '.') end1++;
            while (end2 < version2.length() && version2.charAt(end2) != '.') end2++;
            while (i < end1 && version1.charAt(i) == '0') i++;
            while (j < end2 && version2.charAt(j) == '0') j++;
            int length1 = end1 - i, length2 = end2 - j;
            if (length1 != length2) return length1 < length2 ? -1 : 1;
            for (int k = 0; k < length1; k++) {
                char a = version1.charAt(i + k), b = version2.charAt(j + k);
                if (a != b) return a < b ? -1 : 1;
            }
            i = end1 < version1.length() ? end1 + 1 : end1;
            j = end2 < version2.length() ? end2 + 1 : end2;
        }
        return 0;
    }
}
